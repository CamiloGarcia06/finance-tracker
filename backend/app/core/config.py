"""Configuración central de la aplicación usando Pydantic Settings."""

from functools import lru_cache

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    """Settings de la aplicación cargados desde variables de entorno o .env.

    Attributes:
        DATABASE_URL: Connection string de PostgreSQL.
        SECRET_KEY: Clave secreta para firmar JWT tokens.
        ALGORITHM: Algoritmo de encriptación JWT.
        ACCESS_TOKEN_EXPIRE_MINUTES: Tiempo de expiración del token en minutos.
        CORS_ORIGINS_STR: String con orígenes CORS separados por comas.
        PROJECT_NAME: Nombre del proyecto para OpenAPI docs.
        VERSION: Versión de la API.
        ENVIRONMENT: Entorno de ejecución (development/production).
        LOG_LEVEL: Nivel de logging.
    """

    DATABASE_URL: str
    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    CORS_ORIGINS: str = "http://localhost:5173,http://localhost:3000"
    PROJECT_NAME: str = "Finance Tracker API"
    VERSION: str = "1.0.0"
    ENVIRONMENT: str = "development"
    LOG_LEVEL: str = "INFO"

    @property
    def cors_origins_list(self) -> list[str]:
        """Retorna CORS_ORIGINS como lista de strings."""
        return [origin.strip() for origin in self.CORS_ORIGINS.split(",")]

    class Config:
        env_file = ".env"
        case_sensitive = True


@lru_cache
def get_settings() -> Settings:
    """Retorna instancia singleton de Settings.

    Returns:
        Settings: Configuración de la aplicación.
    """
    return Settings()
