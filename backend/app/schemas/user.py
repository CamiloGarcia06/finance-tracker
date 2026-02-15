"""Schemas Pydantic para validación de usuarios."""

from datetime import datetime
from typing import Optional
from uuid import UUID

from pydantic import BaseModel, EmailStr, Field


class UserBase(BaseModel):
    """Base schema con atributos compartidos."""

    email: EmailStr


class UserCreate(UserBase):
    """Schema para registro de usuario."""

    password: str = Field(min_length=8)


class UserResponse(UserBase):
    """Schema para respuesta de usuario (sin password)."""

    id: UUID
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    """Schema para respuesta de JWT token."""

    access_token: str
    token_type: str = "bearer"


class TokenData(BaseModel):
    """Datos extraídos del JWT token."""

    email: Optional[str] = None
