"""Funciones de seguridad: hashing de passwords y manejo de JWT tokens."""

from datetime import datetime, timedelta
from typing import Optional

from jose import JWTError, jwt
from passlib.context import CryptContext

from app.core.config import get_settings

settings = get_settings()

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verifica que un password en texto plano coincida con su hash.

    Args:
        plain_password: Password en texto plano.
        hashed_password: Hash almacenado en la base de datos.

    Returns:
        True si el password es correcto, False en caso contrario.
    """
    return pwd_context.verify(plain_password, hashed_password)


def get_password_hash(password: str) -> str:
    """Genera un hash bcrypt del password para almacenar en la BD.

    Args:
        password: Password en texto plano.

    Returns:
        Hash bcrypt del password.
    """
    return pwd_context.hash(password)


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    """Crea un JWT token firmado con los datos proporcionados.

    Args:
        data: Payload del token. Típicamente {"sub": email}.
        expires_delta: Tiempo de expiración. Si es None, usa el default de settings.

    Returns:
        JWT token codificado como string.
    """
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(
            minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES
        )
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(
        to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM
    )
    return encoded_jwt


def decode_access_token(token: str) -> Optional[dict]:
    """Valida y decodifica un JWT token.

    Args:
        token: JWT token a decodificar.

    Returns:
        Payload del token si es válido, None si hay error.
    """
    try:
        payload = jwt.decode(
            token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM]
        )
        return payload
    except JWTError:
        return None
