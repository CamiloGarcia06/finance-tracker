# CLAUDE.md - Finance Tracker

## 📋 DESCRIPCIÓN DEL PROYECTO

**Finance Tracker** es un sistema automatizado de gestión financiera personal que:

1. **Lee SMS bancarios** del celular (Android)
2. **Extrae transacciones** (ingresos y egresos) usando parsing inteligente
3. **Almacena en base de datos** PostgreSQL vía API
4. **Visualiza en dashboard web** con gráficos, estadísticas y trazabilidad completa

**Objetivo:** Automatizar el registro de finanzas personales eliminando la entrada manual de datos.

---

## 🏗️ ARQUITECTURA DEL SISTEMA

```
┌─────────────┐
│ App Mobile  │  Flutter (Android)
│  (Flutter)  │  - Lee SMS entrantes
│             │  - Parser de transacciones
└──────┬──────┘  - Envía a API
       │
       │ HTTPS/JSON
       ▼
┌─────────────┐
│     API     │  FastAPI (Python)
│  (Backend)  │  - Autenticación JWT
│             │  - CRUD transacciones
└──────┬──────┘  - Cálculo de balances
       │         - Estadísticas
       │
       ▼
┌─────────────┐
│  Database   │  PostgreSQL
│ (PostgreSQL)│  - Users
│             │  - Transactions
└─────────────┘  - Categories

       │
       │ API REST
       ▼
┌─────────────┐
│     Web     │  React + Vite
│ (Dashboard) │  - Dashboard con gráficos
│             │  - Gestión transacciones
└─────────────┘  - Reportes y stats
```

---

## 🛠️ STACK TECNOLÓGICO

### Backend
- **Framework:** FastAPI (Python 3.11+)
- **ORM:** SQLAlchemy
- **Migraciones:** Alembic
- **Autenticación:** JWT (python-jose + passlib)
- **Base de datos:** PostgreSQL 15+

### Mobile
- **Framework:** Flutter 3.16+
- **State Management:** Provider
- **Storage local:** SQLite (sqflite)
- **HTTP Client:** http package
- **Permisos:** permission_handler, flutter_sms

### Web
- **Framework:** React 18 (con Vite)
- **Routing:** React Router v6
- **HTTP Client:** Axios
- **Gráficos:** Recharts
- **State:** Context API
- **Estilos:** CSS Modules / Tailwind (TBD)

### DevOps
- **Containerización:** Docker + Docker Compose
- **Automatización:** Taskfile
- **CI/CD:** GitHub Actions
- **Hosting Backend:** Railway / Render / Fly.io
- **Hosting Frontend:** Vercel / Netlify
- **Database:** Supabase / ElephantSQL / Railway

---

## 📁 ESTRUCTURA DEL MONOREPO

```
finance-tracker/
├── backend/                    # API FastAPI
│   ├── app/
│   │   ├── api/               # Endpoints (routes)
│   │   │   ├── auth.py
│   │   │   ├── transactions.py
│   │   │   └── stats.py
│   │   ├── core/              # Config, seguridad
│   │   │   ├── config.py
│   │   │   └── security.py
│   │   ├── models/            # Modelos SQLAlchemy
│   │   │   ├── user.py
│   │   │   ├── transaction.py
│   │   │   └── category.py
│   │   ├── schemas/           # Schemas Pydantic
│   │   ├── services/          # Lógica de negocio
│   │   └── main.py
│   ├── tests/
│   ├── alembic/               # Migraciones
│   ├── Dockerfile
│   ├── requirements.txt
│   └── .env
│
├── mobile/                     # App Flutter
│   ├── lib/
│   │   ├── models/            # Modelos Dart
│   │   ├── services/
│   │   │   ├── api_client.dart
│   │   │   ├── sms_service.dart
│   │   │   └── sms_parser.dart
│   │   ├── screens/           # Pantallas
│   │   ├── widgets/           # Componentes
│   │   ├── providers/         # State management
│   │   └── main.dart
│   ├── android/
│   └── pubspec.yaml
│
├── web/                        # Dashboard React
│   ├── src/
│   │   ├── components/        # Componentes reutilizables
│   │   ├── pages/             # Páginas
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Transactions.jsx
│   │   │   └── Login.jsx
│   │   ├── services/          # API client
│   │   ├── context/           # Context API
│   │   ├── hooks/             # Custom hooks
│   │   └── App.jsx
│   ├── public/
│   ├── Dockerfile
│   └── package.json
│
├── docker/                     # Configuraciones Docker
│   ├── nginx/
│   │   └── nginx.conf
│   ├── postgres/
│   │   └── init.sql
│   └── scripts/
│       └── wait-for-it.sh
│
├── docs/                       # Documentación
│   ├── api.md
│   ├── architecture.md
│   └── deployment.md
│
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
│
├── docker-compose.yml          # Desarrollo
├── docker-compose.prod.yml     # Producción
├── Taskfile.yml                # Automatización
├── .env.example
├── .gitignore
├── CLAUDE.md                   # Este archivo
└── README.md
```

---

## 🎯 FLUJO DEL SISTEMA

### 1. Captura de Transacciones (Mobile)
```
SMS Bancario llega → SmsService detecta → SmsParser extrae datos
→ Valida datos → Guarda local (SQLite) → Envía a API → Marca como sincronizado
```

### 2. Procesamiento Backend (API)
```
Recibe transacción → Valida JWT → Valida datos → Calcula balance
→ Detecta duplicados → Categoriza automáticamente → Guarda en PostgreSQL
→ Retorna confirmación
```

### 3. Visualización (Web)
```
Usuario abre dashboard → Fetch transacciones/stats → Renderiza gráficos
→ Permite filtros/búsqueda → CRUD manual de transacciones → Exportar reportes
```

---

## 🔑 DECISIONES TÉCNICAS CLAVE

### 1. Monorepo vs Múltiples Repos
- **Decisión:** Monorepo
- **Razón:** Proyecto personal, facilita sincronización de cambios, versionado conjunto

### 2. PostgreSQL vs MongoDB
- **Decisión:** PostgreSQL
- **Razón:** Datos estructurados, transacciones ACID, mejor para cálculos de balances

### 3. React vs Vue vs Svelte
- **Decisión:** React
- **Razón:** Ecosistema maduro, más librerías de gráficos, experiencia previa

### 4. Provider vs Riverpod vs Bloc
- **Decisión:** Provider (Flutter)
- **Razón:** Más simple, suficiente para este proyecto, curva de aprendizaje baja

### 5. Parsing de SMS
- **Approach:** Regex patterns específicos por banco
- **Desafío:** Cada banco tiene formato diferente
- **Solución:** Lista de patrones configurables, expansible

---

## 📊 MODELOS DE DATOS

### User
```python
{
    id: UUID
    email: string (unique)
    password_hash: string
    created_at: datetime
}
```

### Transaction
```python
{
    id: UUID
    user_id: UUID (FK)
    type: enum ['ingreso', 'egreso']
    amount: decimal (always positive)
    concept: string
    category: string (nullable)
    date: datetime
    raw_message: text (original SMS, optional)
    balance: decimal (balance AFTER this transaction)
    created_at: datetime
}
```

### Category (Opcional/Future)
```python
{
    id: UUID
    user_id: UUID (FK)
    name: string
    type: enum ['ingreso', 'egreso']
    keywords: array[string]  # Para auto-categorización
}
```

---

## 🚀 COMANDOS IMPORTANTES

### Con Taskfile (recomendado)
```bash
# Setup inicial completo
task setup

# Desarrollo
task dev:start              # Levantar todo (backend + web + db)
task dev:backend            # Solo backend
task dev:frontend           # Solo frontend
task dev:logs               # Ver logs

# Base de datos
task db:migrate             # Ejecutar migraciones
task db:reset               # Resetear BD completa
task db:seed                # Datos de prueba

# Testing
task test:all               # Todos los tests
task test:backend           # Solo backend
task test:frontend          # Solo frontend

# Build y deploy
task build:all              # Construir todas las imágenes
task prod:start             # Levantar en producción
```

### Sin Taskfile (Docker Compose directo)
```bash
# Desarrollo
docker-compose up -d
docker-compose logs -f backend
docker-compose down

# Producción
docker-compose -f docker-compose.prod.yml up -d
```

### Backend (local sin Docker)
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Web (local sin Docker)
```bash
cd web
npm install
npm run dev
```

### Mobile (Flutter)
```bash
cd mobile
flutter pub get
flutter run
```

---

## 🐛 TESTING

### Backend
```bash
cd backend
pytest
pytest --cov=app tests/           # Con coverage
pytest tests/test_auth.py -v      # Test específico
```

### Frontend Web
```bash
cd web
npm test
npm run test:coverage
```

### Mobile
```bash
cd mobile
flutter test
flutter test --coverage
```

---

## 🔐 VARIABLES DE ENTORNO CRÍTICAS

### Backend (.env)
```bash
DATABASE_URL=postgresql://user:pass@localhost:5432/finance_tracker
SECRET_KEY=your-super-secret-jwt-key-change-this
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
CORS_ORIGINS=http://localhost:5173,http://localhost:3000
```

### Frontend Web (.env)
```bash
VITE_API_URL=http://localhost:8000/api
```

### Mobile (No usa .env, configurar en código)
```dart
const String API_BASE_URL = 'https://your-api.com/api';
```

---

## 📝 CONVENCIONES DE CÓDIGO

### Git Commits
```
feat: añadir endpoint de estadísticas mensuales
fix: corregir cálculo de balance en eliminación
docs: actualizar README con instrucciones Docker
refactor: simplificar parser de SMS
test: añadir tests para autenticación
```

### Branches
```
main                    # Producción
develop                 # Desarrollo
feature/nombre          # Nueva funcionalidad
fix/nombre             # Corrección de bug
hotfix/nombre          # Fix urgente en producción
```

### Naming
- **Python:** snake_case (funciones, variables)
- **Python:** PascalCase (clases)
- **JavaScript/React:** camelCase (variables, funciones)
- **JavaScript/React:** PascalCase (componentes)
- **Dart/Flutter:** camelCase (variables, funciones)
- **Dart/Flutter:** PascalCase (clases, widgets)

---

## 🎯 PRÓXIMOS PASOS / ROADMAP

### MVP (8 semanas)
- [x] Planificación completa
- [ ] Backend con autenticación
- [ ] Backend CRUD transacciones
- [ ] Backend estadísticas
- [ ] App móvil con parser SMS
- [ ] Web dashboard básico
- [ ] Deploy en producción

### Post-MVP (Futuro)
- [ ] Categorización con ML
- [ ] Presupuestos mensuales
- [ ] Múltiples cuentas bancarias
- [ ] Compartir gastos (familia/pareja)
- [ ] Integración con Open Banking
- [ ] Predicción de gastos futuros
- [ ] Alertas inteligentes
- [ ] App iOS (Swift)

---

## 🚨 PROBLEMAS COMUNES Y SOLUCIONES

### 1. Parser no detecta transacciones
- **Causa:** Formato de SMS diferente al esperado
- **Solución:** Revisar SMS real, ajustar regex en `sms_parser.dart`

### 2. Error de CORS en frontend
- **Causa:** Backend no permite origen del frontend
- **Solución:** Agregar URL en CORS_ORIGINS en backend/.env

### 3. Migraciones fallan
- **Causa:** Cambio en modelos sin crear migración
- **Solución:** `alembic revision --autogenerate -m "descripción"`

### 4. Balance descuadrado
- **Causa:** No se recalcularon balances después de editar/eliminar
- **Solución:** Ejecutar servicio de recálculo de balances

### 5. JWT token expirado
- **Causa:** Token expiró (30 min por defecto)
- **Solución:** Implementar refresh token o aumentar tiempo de expiración

---

## 📚 RECURSOS ÚTILES

### Documentación
- [FastAPI Docs](https://fastapi.tiangolo.com/)
- [Flutter Docs](https://docs.flutter.dev/)
- [React Docs](https://react.dev/)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [Docker Docs](https://docs.docker.com/)

### Herramientas
- Postman/Thunder Client - Testing API
- pgAdmin - Administrar PostgreSQL
- React DevTools - Debug React
- Flutter DevTools - Debug Flutter
- DBeaver - Cliente universal de BD

### Patrones de SMS Bancarios (Ejemplos)
```
Bancolombia: "Compra aprobada por $50,000 en EXITO el 14/02/2026"
Nequi: "Recibiste $100,000 de Juan Perez"
Daviplata: "Retiro exitoso por $30,000"
```

---

## 🤝 CONTRIBUCIÓN

Si trabajas en equipo o quieres contribuir:

1. Fork el repositorio
2. Crea branch: `git checkout -b feature/mi-feature`
3. Commit: `git commit -m 'feat: añadir X'`
4. Push: `git push origin feature/mi-feature`
5. Crea Pull Request

---

## 📞 SOPORTE

Para dudas o problemas:
- Revisa este archivo primero
- Consulta la documentación en `/docs`
- Revisa issues en GitHub
- Contacta al maintainer

---

## 🎓 APRENDIZAJES CLAVE DEL PROYECTO

1. **Parsing de texto no estructurado** es más difícil de lo que parece
2. **Cálculo de balances** requiere transacciones (no solo sumar/restar)
3. **Sincronización móvil** necesita cola local y reintentos
4. **Docker simplifica** enormemente el setup
5. **Monorepo** es excelente para proyectos personales

---

**Última actualización:** 2026-02-14
**Versión:** 1.0.0
**Maintainer:** Camilo Garcia
