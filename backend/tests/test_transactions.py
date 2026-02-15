"""Tests de transacciones: CRUD y cálculo de balances."""


def test_create_transaction(client, auth_headers):
    """Verifica creación de transacción con balance calculado."""
    response = client.post(
        "/api/transactions",
        json={
            "type": "ingreso",
            "amount": "100.00",
            "concept": "Salario",
            "category": "Trabajo",
        },
        headers=auth_headers,
    )
    assert response.status_code == 201
    data = response.json()
    assert data["type"] == "ingreso"
    assert float(data["amount"]) == 100.00
    assert float(data["balance"]) == 100.00
    assert data["concept"] == "Salario"
    assert "id" in data
    assert "user_id" in data


def test_get_transactions(client, auth_headers):
    """Verifica listado paginado de transacciones."""
    # Crear transacciones
    client.post(
        "/api/transactions",
        json={"type": "ingreso", "amount": "100.00"},
        headers=auth_headers,
    )
    client.post(
        "/api/transactions",
        json={"type": "egreso", "amount": "30.00"},
        headers=auth_headers,
    )

    response = client.get("/api/transactions", headers=auth_headers)
    assert response.status_code == 200
    data = response.json()
    assert data["total"] == 2
    assert data["page"] == 1
    assert data["page_size"] == 50
    assert len(data["transactions"]) == 2


def test_get_transaction_by_id(client, auth_headers):
    """Verifica obtener transacción por ID."""
    create_resp = client.post(
        "/api/transactions",
        json={"type": "ingreso", "amount": "50.00"},
        headers=auth_headers,
    )
    transaction_id = create_resp.json()["id"]

    response = client.get(
        f"/api/transactions/{transaction_id}", headers=auth_headers
    )
    assert response.status_code == 200
    assert response.json()["id"] == transaction_id


def test_update_transaction(client, auth_headers):
    """Verifica actualización de transacción con recálculo de balance."""
    create_resp = client.post(
        "/api/transactions",
        json={"type": "ingreso", "amount": "100.00", "concept": "Original"},
        headers=auth_headers,
    )
    transaction_id = create_resp.json()["id"]

    response = client.put(
        f"/api/transactions/{transaction_id}",
        json={"concept": "Modificado", "amount": "200.00"},
        headers=auth_headers,
    )
    assert response.status_code == 200
    data = response.json()
    assert data["concept"] == "Modificado"
    assert float(data["balance"]) == 200.00


def test_delete_transaction(client, auth_headers):
    """Verifica eliminación de transacción."""
    create_resp = client.post(
        "/api/transactions",
        json={"type": "ingreso", "amount": "100.00"},
        headers=auth_headers,
    )
    transaction_id = create_resp.json()["id"]

    response = client.delete(
        f"/api/transactions/{transaction_id}", headers=auth_headers
    )
    assert response.status_code == 204

    # Verificar que ya no existe
    get_resp = client.get(
        f"/api/transactions/{transaction_id}", headers=auth_headers
    )
    assert get_resp.status_code == 404


def test_balance_calculation(client, auth_headers):
    """Test CRÍTICO: verifica cálculo correcto de balances secuenciales.

    Secuencia: ingreso 100, egreso 30, ingreso 50
    Balances esperados: 100, 70, 120
    """
    # Ingreso 100 -> balance = 100
    r1 = client.post(
        "/api/transactions",
        json={"type": "ingreso", "amount": "100.00"},
        headers=auth_headers,
    )
    assert float(r1.json()["balance"]) == 100.00

    # Egreso 30 -> balance = 70
    r2 = client.post(
        "/api/transactions",
        json={"type": "egreso", "amount": "30.00"},
        headers=auth_headers,
    )
    assert float(r2.json()["balance"]) == 70.00

    # Ingreso 50 -> balance = 120
    r3 = client.post(
        "/api/transactions",
        json={"type": "ingreso", "amount": "50.00"},
        headers=auth_headers,
    )
    assert float(r3.json()["balance"]) == 120.00


def test_balance_recalculation_after_delete(client, auth_headers):
    """Verifica que balances se recalculan después de eliminar transacción."""
    # Crear: ingreso 100, egreso 30, ingreso 50
    r1 = client.post(
        "/api/transactions",
        json={"type": "ingreso", "amount": "100.00"},
        headers=auth_headers,
    )
    r2 = client.post(
        "/api/transactions",
        json={"type": "egreso", "amount": "30.00"},
        headers=auth_headers,
    )
    r3 = client.post(
        "/api/transactions",
        json={"type": "ingreso", "amount": "50.00"},
        headers=auth_headers,
    )

    # Eliminar egreso de 30
    client.delete(
        f"/api/transactions/{r2.json()['id']}", headers=auth_headers
    )

    # Verificar que el balance final se recalculó: 100 + 50 = 150
    transactions = client.get("/api/transactions", headers=auth_headers)
    data = transactions.json()["transactions"]
    # La transacción más reciente debe tener balance 150
    balances = sorted(
        [(float(t["balance"]), t["id"]) for t in data],
        key=lambda x: x[0],
    )
    assert balances[-1][0] == 150.00


def test_create_transaction_unauthorized(client):
    """Verifica que crear transacción sin auth retorna 401."""
    response = client.post(
        "/api/transactions",
        json={"type": "ingreso", "amount": "100.00"},
    )
    assert response.status_code == 401
