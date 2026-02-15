"""Tests de estadísticas: balance, resumen y categorías."""


def _create_transactions(client, auth_headers):
    """Helper: crea transacciones para tests de estadísticas."""
    transactions = [
        {"type": "ingreso", "amount": "1000.00", "category": "Salario"},
        {"type": "egreso", "amount": "200.00", "category": "Comida"},
        {"type": "egreso", "amount": "100.00", "category": "Transporte"},
        {"type": "ingreso", "amount": "500.00", "category": "Freelance"},
        {"type": "egreso", "amount": "50.00", "category": "Comida"},
    ]
    for t in transactions:
        client.post("/api/transactions", json=t, headers=auth_headers)


def test_get_balance(client, auth_headers):
    """Verifica que el balance se calcula correctamente."""
    _create_transactions(client, auth_headers)

    response = client.get("/api/stats/balance", headers=auth_headers)
    assert response.status_code == 200
    data = response.json()
    # 1000 - 200 - 100 + 500 - 50 = 1150
    assert float(data["balance"]) == 1150.00


def test_get_balance_empty(client, auth_headers):
    """Verifica balance cero cuando no hay transacciones."""
    response = client.get("/api/stats/balance", headers=auth_headers)
    assert response.status_code == 200
    assert float(response.json()["balance"]) == 0.00


def test_get_summary(client, auth_headers):
    """Verifica resumen estadístico."""
    _create_transactions(client, auth_headers)

    response = client.get("/api/stats/summary", headers=auth_headers)
    assert response.status_code == 200
    data = response.json()
    assert float(data["total_ingresos"]) == 1500.00
    assert float(data["total_egresos"]) == 350.00
    assert float(data["balance"]) == 1150.00
    assert data["count_ingresos"] == 2
    assert data["count_egresos"] == 3


def test_get_categories(client, auth_headers):
    """Verifica estadísticas por categoría."""
    _create_transactions(client, auth_headers)

    response = client.get(
        "/api/stats/categories?type=egreso", headers=auth_headers
    )
    assert response.status_code == 200
    data = response.json()
    assert len(data) > 0
    categories = {item["category"] for item in data}
    assert "Comida" in categories


def test_stats_unauthorized(client):
    """Verifica que stats sin auth retorna 401."""
    response = client.get("/api/stats/balance")
    assert response.status_code == 401
