"""Aplicación FastAPI principal - Finance Tracker API."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from loguru import logger

from app.api import auth, stats, transactions
from app.core.config import get_settings

settings = get_settings()

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="API REST para gestión financiera personal. "
    "Recibe transacciones desde app móvil, calcula balances "
    "y provee estadísticas para el dashboard web.",
    docs_url="/docs",
    redoc_url="/redoc",
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(auth.router)
app.include_router(transactions.router)
app.include_router(stats.router)


@app.get("/")
def root() -> dict:
    """Información de la API."""
    return {
        "message": f"{settings.PROJECT_NAME}",
        "version": settings.VERSION,
        "docs": "/docs",
    }


@app.get("/health")
def health() -> dict:
    """Health check."""
    return {
        "status": "healthy",
        "environment": settings.ENVIRONMENT,
    }


@app.on_event("startup")
def startup_event() -> None:
    logger.info(
        f"Starting {settings.PROJECT_NAME} v{settings.VERSION} "
        f"[{settings.ENVIRONMENT}] - Docs: /docs"
    )
