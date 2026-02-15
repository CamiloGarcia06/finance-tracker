"""Servicio de autenticación: registro y login de usuarios."""

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.core.security import get_password_hash, verify_password
from app.models.user import User
from app.schemas.user import UserCreate


class AuthService:
    """Servicio con lógica de negocio de autenticación."""

    @staticmethod
    def create_user(db: Session, user: UserCreate) -> User:
        """Crea un nuevo usuario con password hasheado.

        Args:
            db: Sesión de base de datos.
            user: Datos del usuario a crear.

        Returns:
            Usuario creado.

        Raises:
            HTTPException 400: Si el email ya está registrado.
        """
        existing = db.query(User).filter(User.email == user.email).first()
        if existing:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered",
            )

        db_user = User(
            email=user.email,
            hashed_password=get_password_hash(user.password),
        )
        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        return db_user

    @staticmethod
    def authenticate_user(db: Session, email: str, password: str) -> User | None:
        """Autentica un usuario verificando email y password.

        Args:
            db: Sesión de base de datos.
            email: Email del usuario.
            password: Password en texto plano.

        Returns:
            Usuario si las credenciales son correctas, None si no.
        """
        user = db.query(User).filter(User.email == email).first()
        if not user:
            return None
        if not verify_password(password, user.hashed_password):
            return None
        return user
