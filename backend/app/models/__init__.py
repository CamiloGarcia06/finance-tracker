"""
=============================================================================
IMPORTACIÓN DE MODELOS - ESENCIAL PARA ALEMBIC
=============================================================================
Este archivo DEBE importar TODOS los modelos SQLAlchemy del proyecto.
Alembic usa Base.metadata para detectar tablas y generar migraciones
con --autogenerate. Si un modelo no se importa aquí, Alembic NO lo
detectará y NO generará su migración.

Al agregar un nuevo modelo:
1. Crear el archivo en app/models/
2. Importarlo aquí
3. Agregarlo a __all__
4. Ejecutar: alembic revision --autogenerate -m "descripción"
=============================================================================
"""

from app.models.base import Base
from app.models.transaction import Transaction, TransactionType
from app.models.user import User

__all__ = ["Base", "User", "Transaction", "TransactionType"]
