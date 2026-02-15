"""Tests de autenticación: registro, login, perfil."""


def test_register_user(client):
    """Verifica que un usuario puede registrarse con email y password."""
    response = client.post(
        "/api/auth/register",
        json={"email": "new@example.com", "password": "newpass123"},
    )
    assert response.status_code == 201
    data = response.json()
    assert data["email"] == "new@example.com"
    assert "id" in data
    assert "hashed_password" not in data


def test_register_duplicate_email(client, test_user):
    """Verifica que no se puede registrar con email duplicado."""
    response = client.post(
        "/api/auth/register",
        json={"email": "test@example.com", "password": "testpass123"},
    )
    assert response.status_code == 400


def test_login(client, test_user):
    """Verifica login exitoso con credenciales correctas."""
    response = client.post(
        "/api/auth/login",
        data={"username": "test@example.com", "password": "testpass123"},
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"


def test_login_invalid_credentials(client, test_user):
    """Verifica que login con password incorrecta retorna 401."""
    response = client.post(
        "/api/auth/login",
        data={"username": "test@example.com", "password": "wrongpassword"},
    )
    assert response.status_code == 401


def test_get_me(client, auth_headers):
    """Verifica que /me retorna datos del usuario autenticado."""
    response = client.get("/api/auth/me", headers=auth_headers)
    assert response.status_code == 200
    data = response.json()
    assert data["email"] == "test@example.com"


def test_get_me_unauthorized(client):
    """Verifica que /me sin token retorna 401."""
    response = client.get("/api/auth/me")
    assert response.status_code == 401
