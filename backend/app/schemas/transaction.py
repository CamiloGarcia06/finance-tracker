"""Schemas Pydantic para validación de transacciones."""

from datetime import datetime
from decimal import Decimal
from typing import Literal, Optional
from uuid import UUID

from pydantic import BaseModel, Field


class TransactionBase(BaseModel):
    """Schema base de transacción."""

    type: Literal["ingreso", "egreso"]
    amount: Decimal = Field(gt=0)
    concept: Optional[str] = Field(default=None, max_length=255)
    category: Optional[str] = Field(default=None, max_length=100)
    date: Optional[datetime] = None
    raw_message: Optional[str] = None


class TransactionCreate(TransactionBase):
    """Schema para crear transacción."""

    pass


class TransactionUpdate(BaseModel):
    """Schema para actualizar transacción (campos opcionales para PATCH)."""

    type: Optional[Literal["ingreso", "egreso"]] = None
    amount: Optional[Decimal] = Field(default=None, gt=0)
    concept: Optional[str] = Field(default=None, max_length=255)
    category: Optional[str] = Field(default=None, max_length=100)
    date: Optional[datetime] = None


class TransactionResponse(TransactionBase):
    """Schema para respuesta de transacción."""

    id: UUID
    user_id: UUID
    balance: Decimal
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class TransactionListResponse(BaseModel):
    """Lista paginada de transacciones."""

    total: int
    page: int
    page_size: int
    transactions: list[TransactionResponse]


class BulkTransactionCreate(BaseModel):
    """Schema para creación masiva de transacciones."""

    transactions: list[TransactionCreate] = Field(min_length=1, max_length=100)
