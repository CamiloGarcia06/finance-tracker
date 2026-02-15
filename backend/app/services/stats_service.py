"""Servicio de estadísticas: balance, resumen, mensuales y por categoría."""

from datetime import datetime
from decimal import Decimal
from typing import Optional
from uuid import UUID

from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.transaction import Transaction, TransactionType


class StatsService:
    """Servicio con lógica de cálculo de estadísticas financieras."""

    @staticmethod
    def get_current_balance(db: Session, user_id: UUID) -> dict:
        """Obtiene balance actual desde la última transacción.

        Args:
            db: Sesión de base de datos.
            user_id: ID del usuario.

        Returns:
            Dict con balance y fecha de última actualización.
        """
        last_transaction = (
            db.query(Transaction)
            .filter(Transaction.user_id == user_id)
            .order_by(Transaction.date.desc(), Transaction.created_at.desc())
            .first()
        )
        if not last_transaction:
            return {"balance": Decimal("0.00"), "last_updated": None}
        return {
            "balance": last_transaction.balance,
            "last_updated": last_transaction.date,
        }

    @staticmethod
    def get_summary(
        db: Session,
        user_id: UUID,
        date_from: Optional[datetime] = None,
        date_to: Optional[datetime] = None,
    ) -> dict:
        """Obtiene resumen estadístico de un período.

        Args:
            db: Sesión de base de datos.
            user_id: ID del usuario.
            date_from: Fecha inicio del período.
            date_to: Fecha fin del período.

        Returns:
            Dict con total_ingresos, total_egresos, balance, y conteos.
        """
        query = db.query(Transaction).filter(Transaction.user_id == user_id)

        if date_from:
            query = query.filter(Transaction.date >= date_from)
        if date_to:
            query = query.filter(Transaction.date <= date_to)

        ingresos = query.filter(
            Transaction.type == TransactionType.INGRESO
        ).all()
        egresos = query.filter(
            Transaction.type == TransactionType.EGRESO
        ).all()

        total_ingresos = sum(
            Decimal(str(t.amount)) for t in ingresos
        ) if ingresos else Decimal("0.00")
        total_egresos = sum(
            Decimal(str(t.amount)) for t in egresos
        ) if egresos else Decimal("0.00")

        return {
            "total_ingresos": total_ingresos,
            "total_egresos": total_egresos,
            "balance": total_ingresos - total_egresos,
            "count_ingresos": len(ingresos),
            "count_egresos": len(egresos),
        }

    @staticmethod
    def get_monthly_stats(
        db: Session, user_id: UUID, months: int = 12
    ) -> list[dict]:
        """Obtiene estadísticas mensuales agrupadas.

        Usa date_trunc de PostgreSQL para agrupar transacciones por mes.

        Args:
            db: Sesión de base de datos.
            user_id: ID del usuario.
            months: Número de meses a incluir.

        Returns:
            Lista de dicts con month, ingresos, egresos, net, balance.
        """
        month_col = func.date_trunc("month", Transaction.date).label("month")

        results = (
            db.query(
                month_col,
                Transaction.type,
                func.sum(Transaction.amount).label("total"),
            )
            .filter(Transaction.user_id == user_id)
            .group_by(month_col, Transaction.type)
            .order_by(month_col.desc())
            .all()
        )

        # Agrupar por mes
        monthly: dict[str, dict] = {}
        for row in results:
            month_str = row.month.strftime("%Y-%m")
            if month_str not in monthly:
                monthly[month_str] = {
                    "month": month_str,
                    "ingresos": Decimal("0.00"),
                    "egresos": Decimal("0.00"),
                }

            if row.type == TransactionType.INGRESO:
                monthly[month_str]["ingresos"] = Decimal(str(row.total))
            else:
                monthly[month_str]["egresos"] = Decimal(str(row.total))

        # Calcular net y balance acumulado
        result_list = []
        running_balance = Decimal("0.00")
        for month_str in sorted(monthly.keys()):
            data = monthly[month_str]
            net = data["ingresos"] - data["egresos"]
            running_balance += net
            result_list.append(
                {
                    "month": data["month"],
                    "ingresos": data["ingresos"],
                    "egresos": data["egresos"],
                    "net": net,
                    "balance": running_balance,
                }
            )

        # Limitar a los últimos N meses y retornar en orden DESC
        return list(reversed(result_list[-months:]))

    @staticmethod
    def get_category_stats(
        db: Session,
        user_id: UUID,
        type: str,
        date_from: Optional[datetime] = None,
        date_to: Optional[datetime] = None,
    ) -> list[dict]:
        """Obtiene estadísticas agrupadas por categoría.

        Args:
            db: Sesión de base de datos.
            user_id: ID del usuario.
            type: Tipo de transacción (ingreso/egreso).
            date_from: Fecha inicio.
            date_to: Fecha fin.

        Returns:
            Lista de dicts con category, amount, count, percentage.
        """
        query = (
            db.query(
                Transaction.category,
                func.sum(Transaction.amount).label("amount"),
                func.count(Transaction.id).label("count"),
            )
            .filter(
                Transaction.user_id == user_id,
                Transaction.type == type,
            )
            .group_by(Transaction.category)
        )

        if date_from:
            query = query.filter(Transaction.date >= date_from)
        if date_to:
            query = query.filter(Transaction.date <= date_to)

        results = query.all()

        # Calcular total para porcentajes
        total = sum(Decimal(str(row.amount)) for row in results) if results else Decimal("1")

        return [
            {
                "category": row.category or "Sin categoría",
                "amount": Decimal(str(row.amount)),
                "count": row.count,
                "percentage": float(
                    (Decimal(str(row.amount)) / total) * 100
                ),
            }
            for row in results
        ]
