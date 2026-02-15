"""Endpoints de estadísticas: balance, resumen, mensuales, categorías."""

from datetime import datetime
from typing import Literal, Optional

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.core.database import get_db
from app.models.user import User
from app.schemas.stats import BalanceResponse, CategoryStats, MonthlyStats, SummaryStats
from app.services.stats_service import StatsService

router = APIRouter(prefix="/api/stats", tags=["Statistics"])


@router.get("/balance", response_model=BalanceResponse)
def get_balance(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> BalanceResponse:
    """Obtiene balance actual."""
    return StatsService.get_current_balance(db, current_user.id)


@router.get("/summary", response_model=SummaryStats)
def get_summary(
    date_from: Optional[datetime] = Query(default=None),
    date_to: Optional[datetime] = Query(default=None),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> SummaryStats:
    """Obtiene resumen estadístico con filtros opcionales de fecha."""
    return StatsService.get_summary(db, current_user.id, date_from, date_to)


@router.get("/monthly", response_model=list[MonthlyStats])
def get_monthly_stats(
    months: int = Query(default=12, ge=1, le=24),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> list[MonthlyStats]:
    """Obtiene estadísticas mensuales de los últimos N meses."""
    return StatsService.get_monthly_stats(db, current_user.id, months)


@router.get("/categories", response_model=list[CategoryStats])
def get_category_stats(
    type: Literal["ingreso", "egreso"] = Query(default="egreso"),
    date_from: Optional[datetime] = Query(default=None),
    date_to: Optional[datetime] = Query(default=None),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> list[CategoryStats]:
    """Obtiene estadísticas agrupadas por categoría."""
    return StatsService.get_category_stats(
        db, current_user.id, type, date_from, date_to
    )
