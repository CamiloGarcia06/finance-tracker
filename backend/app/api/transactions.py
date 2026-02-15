"""Endpoints de transacciones: CRUD y operaciones masivas."""

from datetime import datetime
from typing import Optional
from uuid import UUID

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.core.database import get_db
from app.models.user import User
from app.schemas.transaction import (
    BulkTransactionCreate,
    TransactionCreate,
    TransactionListResponse,
    TransactionResponse,
    TransactionUpdate,
)
from app.services.transaction_service import TransactionService

router = APIRouter(prefix="/api/transactions", tags=["Transactions"])


@router.post("", response_model=TransactionResponse, status_code=201)
def create_transaction(
    transaction: TransactionCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> TransactionResponse:
    """Crea nueva transacción con balance calculado automáticamente."""
    return TransactionService.create(db, transaction, current_user.id)


@router.post("/bulk", response_model=list[TransactionResponse])
def create_bulk_transactions(
    data: BulkTransactionCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> list[TransactionResponse]:
    """Crea múltiples transacciones. Útil para importar historial de SMS."""
    created = []
    for transaction in data.transactions:
        result = TransactionService.create(db, transaction, current_user.id)
        created.append(result)
    return created


@router.get("", response_model=TransactionListResponse)
def get_transactions(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=50, ge=1, le=100),
    type: Optional[str] = Query(default=None),
    category: Optional[str] = Query(default=None),
    date_from: Optional[datetime] = Query(default=None),
    date_to: Optional[datetime] = Query(default=None),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> TransactionListResponse:
    """Obtiene transacciones paginadas con filtros opcionales.

    Parámetros de filtrado:
    - **type**: ingreso o egreso
    - **category**: nombre de categoría
    - **date_from**: fecha inicio (ISO 8601)
    - **date_to**: fecha fin (ISO 8601)
    - **page**: número de página (default 1)
    - **page_size**: registros por página (1-100, default 50)
    """
    transactions, total = TransactionService.get_all(
        db,
        user_id=current_user.id,
        type=type,
        category=category,
        date_from=date_from,
        date_to=date_to,
        page=page,
        page_size=page_size,
    )
    return TransactionListResponse(
        total=total,
        page=page,
        page_size=page_size,
        transactions=transactions,
    )


@router.get("/{transaction_id}", response_model=TransactionResponse)
def get_transaction(
    transaction_id: UUID,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> TransactionResponse:
    """Obtiene transacción específica por ID."""
    return TransactionService.get_by_id(db, transaction_id, current_user.id)


@router.put("/{transaction_id}", response_model=TransactionResponse)
def update_transaction(
    transaction_id: UUID,
    transaction_update: TransactionUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> TransactionResponse:
    """Actualiza transacción. Todos los balances se recalculan automáticamente."""
    return TransactionService.update(
        db, transaction_id, transaction_update, current_user.id
    )


@router.delete("/{transaction_id}", status_code=204)
def delete_transaction(
    transaction_id: UUID,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> None:
    """Elimina transacción. Balances subsecuentes se recalculan automáticamente."""
    TransactionService.delete(db, transaction_id, current_user.id)
