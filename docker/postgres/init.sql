-- =============================================================================
-- Finance Tracker - PostgreSQL Initialization Script
-- =============================================================================
-- Runs on first container startup when the data volume is empty.
-- Creates the application database and configures basic settings.
-- =============================================================================

-- Create the finance_tracker database if it doesn't exist
-- (POSTGRES_DB env var in docker-compose already creates the main DB,
--  but this script ensures idempotent setup)
SELECT 'CREATE DATABASE finance_tracker'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'finance_tracker')\gexec

-- Create application user if it doesn't exist
DO
$$
BEGIN
    IF NOT EXISTS (SELECT FROM pg_catalog.pg_roles WHERE rolname = 'finance_user') THEN
        CREATE ROLE finance_user WITH LOGIN PASSWORD 'finance_pass';
    END IF;
END
$$;

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE finance_tracker TO finance_user;

-- Connect to finance_tracker and configure
\c finance_tracker

-- Grant schema privileges
GRANT ALL ON SCHEMA public TO finance_user;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO finance_user;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO finance_user;

-- Enable useful extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
