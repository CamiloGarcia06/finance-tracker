#!/usr/bin/env bash
# =============================================================================
# wait-for-it.sh - Wait for a service to become available
# =============================================================================
# Usage: ./wait-for-it.sh host:port [-t timeout] [-- command args]
# Example: ./wait-for-it.sh postgres:5432 -t 30 -- python app.py
# =============================================================================

set -e

WAITFORIT_cmdname=${0##*/}
WAITFORIT_TIMEOUT=30
WAITFORIT_QUIET=0
WAITFORIT_HOST=""
WAITFORIT_PORT=""
WAITFORIT_CMD=""

usage() {
    echo "Usage: $WAITFORIT_cmdname host:port [-t timeout] [-- command args]"
    echo ""
    echo "  -t TIMEOUT     Timeout in seconds (default: 30)"
    echo "  -q             Quiet mode"
    echo "  -- COMMAND     Execute command after the service is available"
    exit 1
}

wait_for() {
    if [ "$WAITFORIT_QUIET" -eq 0 ]; then
        echo "$WAITFORIT_cmdname: waiting $WAITFORIT_TIMEOUT seconds for $WAITFORIT_HOST:$WAITFORIT_PORT"
    fi

    local start_ts=$(date +%s)
    while :; do
        (echo -n > /dev/tcp/$WAITFORIT_HOST/$WAITFORIT_PORT) >/dev/null 2>&1
        local result=$?
        if [ $result -eq 0 ]; then
            local end_ts=$(date +%s)
            if [ "$WAITFORIT_QUIET" -eq 0 ]; then
                echo "$WAITFORIT_cmdname: $WAITFORIT_HOST:$WAITFORIT_PORT is available after $((end_ts - start_ts)) seconds"
            fi
            break
        fi

        local now_ts=$(date +%s)
        if [ $((now_ts - start_ts)) -ge "$WAITFORIT_TIMEOUT" ]; then
            echo "$WAITFORIT_cmdname: timeout after $WAITFORIT_TIMEOUT seconds waiting for $WAITFORIT_HOST:$WAITFORIT_PORT"
            exit 1
        fi

        sleep 1
    done

    if [ -n "$WAITFORIT_CMD" ]; then
        exec $WAITFORIT_CMD
    fi
}

# Parse arguments
while [ $# -gt 0 ]; do
    case "$1" in
        *:*)
            WAITFORIT_HOST=$(echo "$1" | cut -d: -f1)
            WAITFORIT_PORT=$(echo "$1" | cut -d: -f2)
            shift
            ;;
        -t)
            WAITFORIT_TIMEOUT="$2"
            shift 2
            ;;
        -q)
            WAITFORIT_QUIET=1
            shift
            ;;
        --)
            shift
            WAITFORIT_CMD="$@"
            break
            ;;
        *)
            usage
            ;;
    esac
done

if [ -z "$WAITFORIT_HOST" ] || [ -z "$WAITFORIT_PORT" ]; then
    echo "Error: host and port are required"
    usage
fi

wait_for
