"""Dependencies de FastAPI: autenticación y sesión de base de datos."""

from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import decode_access_token
from app.models.user import User

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")


def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
) -> User:
    """Valida JWT token y retorna el usuario autenticado.

    Se usa como dependency en endpoints protegidos:
        @router.get("/protected")
        def endpoint(current_user: User = Depends(get_current_user)):
            ...

    Args:
        token: JWT token extraído del header Authorization.
        db: Sesión de base de datos.

    Returns:
        Usuario autenticado.

    Raises:
        HTTPException 401: Si el token es inválido o el usuario no existe.
        HTTPException 400: Si el usuario está inactivo.
    """
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )

    payload = decode_access_token(token)
    if payload is None:
        raise credentials_exception

    email: str | None = payload.get("sub")
    if email is None:
        raise credentials_exception

    user = db.query(User).filter(User.email == email).first()
    if user is None:
        raise credentials_exception

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Inactive user",
        )

    return user
