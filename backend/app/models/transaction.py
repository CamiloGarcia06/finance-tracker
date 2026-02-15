"""Modelo SQLAlchemy Transaction - define la tabla 'transactions' en PostgreSQL.

Este modelo es CRÍTICO porque maneja el cálculo de balances.
Cada transacción almacena el balance resultante DESPUÉS de aplicarse.
La lógica de cálculo está en TransactionService, no en el modelo.
"""

import enum
import uuid
from datetime import datetime

from sqlalchemy import (
    Column,
    DateTime,
    ForeignKey,
    Index,
    Numeric,
    String,
    Text,
    Uuid,
)
from sqlalchemy.orm import relationship

from app.models.base import Base


class TransactionType(str, enum.Enum):
    """Tipo de transacción financiera."""

    INGRESO = "ingreso"
    EGRESO = "egreso"


class Transaction(Base):
    """Modelo de transacción financiera.

    Cada transacción registra un movimiento de dinero (ingreso o egreso)
    y almacena el balance resultante después de aplicarse.

    Attributes:
        id: Identificador único UUID.
        user_id: FK al usuario dueño de la transacción.
        type: Tipo de transacción (ingreso/egreso).
        amount: Monto de la transacción (siempre positivo).
        concept: Descripción de la transacción.
        category: Categoría para estadísticas.
        date: Fecha de la transacción.
        balance: Balance DESPUÉS de esta transacción.
        raw_message: SMS original (si aplica).
        created_at: Fecha de creación del registro.
        updated_at: Fecha de última actualización.
    """

    __tablename__ = "transactions"

    id = Column(Uuid, primary_key=True, default=uuid.uuid4, index=True)
    user_id = Column(
        Uuid,
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
    )
    type = Column(String(10), nullable=False)
    amount = Column(Numeric(15, 2), nullable=False)
    concept = Column(String(255), nullable=True)
    category = Column(String(100), nullable=True)
    date = Column(DateTime, default=datetime.utcnow, nullable=False, index=True)
    balance = Column(Numeric(15, 2), nullable=False)
    raw_message = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(
        DateTime, default=datetime.utcnow, onupdate=datetime.utcnow
    )

    user = relationship("User", back_populates="transactions")

    __table_args__ = (
        Index("idx_user_date", "user_id", "date"),
        Index("idx_user_type", "user_id", "type"),
        Index("idx_user_category", "user_id", "category"),
    )

    def __repr__(self) -> str:
        return f"<Transaction {self.type} ${self.amount} balance=${self.balance}>"
