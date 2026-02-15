"""Servicio de transacciones - SERVICIO MÁS CRÍTICO del sistema.

Maneja la lógica de creación, actualización, eliminación de transacciones
y el cálculo/recálculo de balances. El balance de cada transacción
representa el saldo DESPUÉS de aplicar esa transacción.
"""

from datetime import datetime
from decimal import Decimal
from typing import Optional
from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.transaction import Transaction, TransactionType
from app.schemas.transaction import TransactionCreate, TransactionUpdate


class TransactionService:
    """Servicio con lógica de negocio de transacciones y balances."""

    @staticmethod
    def _get_last_balance(db: Session, user_id: UUID) -> Decimal:
        """Obtiene el último balance del usuario.

        Args:
            db: Sesión de base de datos.
            user_id: ID del usuario.

        Returns:
            Último balance o Decimal("0.00") si no hay transacciones.
        """
        last_transaction = (
            db.query(Transaction)
            .filter(Transaction.user_id == user_id)
            .order_by(Transaction.date.desc(), Transaction.created_at.desc())
            .first()
        )
        if last_transaction:
            return Decimal(str(last_transaction.balance))
        return Decimal("0.00")

    @staticmethod
    def _recalculate_balances(db: Session, user_id: UUID) -> None:
        """Recalcula TODOS los balances del usuario para mantener consistencia.

        Itera sobre todas las transacciones ordenadas cronológicamente
        y recalcula el balance acumulado.

        Args:
            db: Sesión de base de datos.
            user_id: ID del usuario.
        """
        transactions = (
            db.query(Transaction)
            .filter(Transaction.user_id == user_id)
            .order_by(Transaction.date.asc(), Transaction.created_at.asc())
            .all()
        )
        if not transactions:
            return

        running_balance = Decimal("0.00")
        for trans in transactions:
            amount = Decimal(str(trans.amount))
            if trans.type == TransactionType.INGRESO:
                running_balance += amount
            else:
                running_balance -= amount
            trans.balance = running_balance

        db.commit()

    @staticmethod
    def create(
        db: Session, transaction: TransactionCreate, user_id: UUID
    ) -> Transaction:
        """Crea una nueva transacción y calcula su balance.

        El balance se calcula como:
        - Ingreso: balance_anterior + amount
        - Egreso: balance_anterior - amount

        Args:
            db: Sesión de base de datos.
            transaction: Datos de la transacción a crear.
            user_id: ID del usuario dueño.

        Returns:
            Transacción creada con balance calculado.
        """
        previous_balance = TransactionService._get_last_balance(db, user_id)
        amount = Decimal(str(transaction.amount))

        if transaction.type == "ingreso":
            new_balance = previous_balance + amount
        else:
            new_balance = previous_balance - amount

        db_transaction = Transaction(
            user_id=user_id,
            type=transaction.type,
            amount=amount,
            concept=transaction.concept,
            category=transaction.category,
            date=transaction.date or datetime.utcnow(),
            balance=new_balance,
            raw_message=transaction.raw_message,
        )
        db.add(db_transaction)
        db.commit()
        db.refresh(db_transaction)

        # Recalcular por si la fecha insertada no es la más reciente
        TransactionService._recalculate_balances(db, user_id)
        db.refresh(db_transaction)

        return db_transaction

    @staticmethod
    def get_by_id(db: Session, transaction_id: UUID, user_id: UUID) -> Transaction:
        """Obtiene transacción por ID verificando ownership.

        Args:
            db: Sesión de base de datos.
            transaction_id: ID de la transacción.
            user_id: ID del usuario (para verificar ownership).

        Returns:
            Transacción encontrada.

        Raises:
            HTTPException 404: Si la transacción no existe o no pertenece al usuario.
        """
        transaction = (
            db.query(Transaction)
            .filter(
                Transaction.id == transaction_id,
                Transaction.user_id == user_id,
            )
            .first()
        )
        if not transaction:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Transaction not found",
            )
        return transaction

    @staticmethod
    def update(
        db: Session,
        transaction_id: UUID,
        transaction_update: TransactionUpdate,
        user_id: UUID,
    ) -> Transaction:
        """Actualiza transacción y recalcula todos los balances.

        Args:
            db: Sesión de base de datos.
            transaction_id: ID de la transacción a actualizar.
            transaction_update: Campos a actualizar.
            user_id: ID del usuario (para verificar ownership).

        Returns:
            Transacción actualizada.
        """
        transaction = TransactionService.get_by_id(db, transaction_id, user_id)
        update_data = transaction_update.model_dump(exclude_unset=True)

        for field, value in update_data.items():
            setattr(transaction, field, value)

        db.commit()
        TransactionService._recalculate_balances(db, user_id)
        db.refresh(transaction)
        return transaction

    @staticmethod
    def delete(db: Session, transaction_id: UUID, user_id: UUID) -> None:
        """Elimina transacción y recalcula balances subsecuentes.

        Args:
            db: Sesión de base de datos.
            transaction_id: ID de la transacción a eliminar.
            user_id: ID del usuario (para verificar ownership).
        """
        transaction = TransactionService.get_by_id(db, transaction_id, user_id)
        db.delete(transaction)
        db.commit()
        TransactionService._recalculate_balances(db, user_id)

    @staticmethod
    def get_all(
        db: Session,
        user_id: UUID,
        type: Optional[str] = None,
        category: Optional[str] = None,
        date_from: Optional[datetime] = None,
        date_to: Optional[datetime] = None,
        page: int = 1,
        page_size: int = 50,
    ) -> tuple[list[Transaction], int]:
        """Obtiene transacciones paginadas con filtros opcionales.

        Args:
            db: Sesión de base de datos.
            user_id: ID del usuario.
            type: Filtrar por tipo (ingreso/egreso).
            category: Filtrar por categoría.
            date_from: Fecha inicio del rango.
            date_to: Fecha fin del rango.
            page: Número de página (desde 1).
            page_size: Cantidad de registros por página.

        Returns:
            Tupla con (lista de transacciones, total de registros).
        """
        query = db.query(Transaction).filter(Transaction.user_id == user_id)

        if type:
            query = query.filter(Transaction.type == type)
        if category:
            query = query.filter(Transaction.category == category)
        if date_from:
            query = query.filter(Transaction.date >= date_from)
        if date_to:
            query = query.filter(Transaction.date <= date_to)

        total = query.count()

        transactions = (
            query.order_by(Transaction.date.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
            .all()
        )

        return transactions, total
