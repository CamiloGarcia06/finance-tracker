"""Modelo SQLAlchemy User - define la tabla 'users' en PostgreSQL.

Este modelo es la fuente de verdad para la estructura de la tabla users.
Alembic detecta cambios aquí y genera migraciones automáticamente.
"""

import uuid
from datetime import datetime

from sqlalchemy import Boolean, Column, DateTime, String, Uuid
from sqlalchemy.orm import relationship

from app.models.base import Base


class User(Base):
    """Modelo de usuario para autenticación y ownership de transacciones.

    Attributes:
        id: Identificador único UUID.
        email: Email único del usuario (usado como login).
        hashed_password: Hash bcrypt del password.
        is_active: Si el usuario está activo.
        created_at: Fecha de creación.
        updated_at: Fecha de última actualización.
        transactions: Relación con transacciones del usuario.
    """

    __tablename__ = "users"

    id = Column(Uuid, primary_key=True, default=uuid.uuid4, index=True)
    email = Column(String(255), unique=True, nullable=False, index=True)
    hashed_password = Column(String(255), nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(
        DateTime, default=datetime.utcnow, onupdate=datetime.utcnow
    )

    transactions = relationship(
        "Transaction", back_populates="user", cascade="all, delete-orphan"
    )

    def __repr__(self) -> str:
        return f"<User {self.email}>"
