"""Schemas Pydantic para estadísticas."""

from datetime import datetime
from decimal import Decimal
from typing import Optional

from pydantic import BaseModel


class BalanceResponse(BaseModel):
    """Respuesta con balance actual."""

    balance: Decimal
    last_updated: Optional[datetime] = None


class SummaryStats(BaseModel):
    """Estadísticas resumen de un período."""

    total_ingresos: Decimal
    total_egresos: Decimal
    balance: Decimal
    count_ingresos: int
    count_egresos: int


class MonthlyStats(BaseModel):
    """Estadísticas de un mes específico."""

    month: str
    ingresos: Decimal
    egresos: Decimal
    balance: Decimal
    net: Decimal


class CategoryStats(BaseModel):
    """Estadísticas por categoría."""

    category: str
    amount: Decimal
    count: int
    percentage: float
