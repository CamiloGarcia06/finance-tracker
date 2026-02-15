"""
=============================================================================
Configuración de Alembic para auto-generate de migraciones.
=============================================================================
CRÍTICO: Se DEBEN importar TODOS los modelos SQLAlchemy aquí para que
Alembic los detecte al ejecutar --autogenerate. Si un modelo no se importa,
su tabla NO aparecerá en las migraciones generadas.
=============================================================================
"""

import sys
from logging.config import fileConfig
from pathlib import Path

from alembic import context
from sqlalchemy import engine_from_config, pool

# Agregar el directorio raíz del backend al path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from app.core.config import get_settings
from app.models.base import Base

# CRÍTICO: Importar TODOS los modelos para que Alembic los detecte
from app.models.user import User  # noqa: F401
from app.models.transaction import Transaction  # noqa: F401

# Configuración de Alembic
config = context.config

# Configurar logging
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

# Configurar URL de BD desde Settings
settings = get_settings()
config.set_main_option("sqlalchemy.url", settings.DATABASE_URL)

# Metadata de los modelos para auto-generate
target_metadata = Base.metadata


def run_migrations_offline() -> None:
    """Ejecuta migraciones en modo 'offline' (genera SQL sin conectar a BD)."""
    url = config.get_main_option("sqlalchemy.url")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )

    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online() -> None:
    """Ejecuta migraciones en modo 'online' (conecta a BD y aplica cambios)."""
    connectable = engine_from_config(
        config.get_section(config.config_ini_section, {}),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )

    with connectable.connect() as connection:
        context.configure(
            connection=connection,
            target_metadata=target_metadata,
        )

        with context.begin_transaction():
            context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
