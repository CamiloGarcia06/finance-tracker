# Finance Tracker

Sistema de gestion financiera personal que automatiza el registro de transacciones leyendo SMS bancarios desde Android, almacenandolas via API y visualizandolas en un dashboard web.

```
SMS Bancario → App Flutter → API FastAPI → PostgreSQL → Dashboard React
```

## Arquitectura

```
┌─────────────┐     HTTPS/JSON     ┌─────────────┐     SQL     ┌─────────────┐
│   Mobile    │ ──────────────────► │   Backend   │ ──────────► │  Database   │
│  (Flutter)  │                     │  (FastAPI)  │             │ (PostgreSQL)│
└─────────────┘                     └──────┬──────┘             └─────────────┘
                                           │ API REST
                                           ▼
                                    ┌─────────────┐
                                    │     Web     │
                                    │   (React)   │
                                    └─────────────┘
```

| Componente | Tecnologia | Funcion |
|------------|-----------|---------|
| **Backend** | FastAPI + SQLAlchemy + Alembic | API REST, auth JWT, CRUD transacciones |
| **Web** | React 18 + Vite + Recharts | Dashboard, graficos, reportes |
| **Mobile** | Flutter + Provider | Lectura de SMS, parsing, sincronizacion |
| **Database** | PostgreSQL 15 | Persistencia de datos |
| **DevOps** | Docker + Taskfile | Containerizacion y automatizacion |

## Requisitos Previos

- [Docker](https://docs.docker.com/get-docker/) y Docker Compose
- [Task](https://taskfile.dev/installation/) (task runner)
- [Flutter](https://docs.flutter.dev/get-started/install) (solo para mobile)

## Inicio Rapido

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/finance-tracker.git
cd finance-tracker

# 2. Setup inicial (crea .env desde template)
task setup

# 3. Editar variables de entorno
nano .env

# 4. Levantar todos los servicios
task dev:start

# 5. Abrir en navegador
#    Backend API:  http://localhost:8000/docs
#    Frontend:     http://localhost:5173
```

## Estructura del Proyecto

```
finance-tracker/
├── backend/                # API FastAPI
│   ├── app/
│   │   ├── api/            # Endpoints (auth, transactions, stats)
│   │   ├── core/           # Config, seguridad
│   │   ├── models/         # Modelos SQLAlchemy
│   │   ├── schemas/        # Schemas Pydantic
│   │   ├── services/       # Logica de negocio
│   │   └── main.py
│   ├── tests/
│   ├── alembic/            # Migraciones de DB
│   ├── Dockerfile          # Dev (hot-reload)
│   └── Dockerfile.prod     # Prod (Gunicorn)
│
├── web/                    # Dashboard React
│   ├── src/
│   │   ├── components/     # Componentes reutilizables
│   │   ├── pages/          # Dashboard, Transactions, Login
│   │   ├── services/       # API client (Axios)
│   │   ├── context/        # Context API
│   │   └── hooks/          # Custom hooks
│   ├── Dockerfile          # Dev (Vite hot-reload)
│   └── Dockerfile.prod     # Prod (Nginx)
│
├── mobile/                 # App Flutter (sin Docker)
│   ├── lib/
│   │   ├── models/         # Modelos Dart
│   │   ├── services/       # SMS parser, API client
│   │   ├── screens/        # Pantallas
│   │   └── providers/      # State management
│   └── pubspec.yaml
│
├── docker/                 # Configuraciones Docker
│   ├── nginx/nginx.conf    # Nginx para produccion
│   ├── postgres/init.sql   # Script de inicializacion DB
│   └── scripts/            # Scripts auxiliares
│
├── docker-compose.yml      # Desarrollo (hot-reload)
├── docker-compose.prod.yml # Produccion (optimizado)
├── Taskfile.yml            # Automatizacion de tareas
├── .env.example            # Template de variables de entorno
└── CLAUDE.md               # Contexto para agentes AI
```

## Comandos con Taskfile

Ver todas las tareas disponibles:

```bash
task --list
```

### Desarrollo

```bash
task dev:start           # Levantar todos los servicios
task dev:stop            # Detener servicios
task dev:restart         # Reiniciar servicios
task dev:logs            # Ver logs (follow)
task dev:backend         # Solo backend + postgres
task dev:frontend        # Solo frontend
task dev:db              # Solo base de datos
task dev:pgadmin         # Levantar pgAdmin (http://localhost:5050)
```

### Shells interactivos

```bash
task dev:shell:backend   # Bash en contenedor backend
task dev:shell:frontend  # Shell en contenedor frontend
task dev:shell:db        # psql directo a PostgreSQL
```

### Base de Datos

```bash
task db:migrate          # Ejecutar migraciones Alembic
task db:rollback         # Revertir ultima migracion
task db:migration -- 'descripcion'  # Crear nueva migracion
task db:seed             # Cargar datos de prueba
task db:reset            # Drop + Create + Migrate
task db:backup           # Backup comprimido (.sql.gz)
task db:restore -- backups/archivo.sql.gz  # Restaurar backup
```

### Testing y Calidad

```bash
task test:all            # Todos los tests
task test:backend        # Tests backend (pytest)
task test:frontend       # Tests frontend
task test:coverage       # Tests con coverage
task lint:backend        # Black + Flake8
task lint:frontend       # ESLint
task format              # Formatear todo el codigo
```

### Build y Produccion

```bash
task build:all           # Construir imagenes de desarrollo
task prod:build          # Construir imagenes de produccion
task prod:start          # Levantar en produccion
task prod:stop           # Detener produccion
task prod:logs           # Logs de produccion
task prod:health         # Verificar salud de servicios
```

### Limpieza

```bash
task clean               # Limpiar archivos temporales
task clean:docker        # Limpiar contenedores, imagenes y volumenes
task clean:deps          # Eliminar node_modules y venv
```

## Desarrollo sin Docker

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Web

```bash
cd web
npm install
npm run dev
```

### Mobile

```bash
cd mobile
flutter pub get
flutter run
```

## Variables de Entorno

Copiar `.env.example` a `.env` y configurar:

```bash
# Database
POSTGRES_USER=finance_user
POSTGRES_PASSWORD=finance_pass
POSTGRES_DB=finance_tracker

# Backend
SECRET_KEY=cambiar-en-produccion
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
CORS_ORIGINS=http://localhost:5173,http://localhost:3000

# Frontend
VITE_API_URL=http://localhost:8000
```

## Puertos

| Servicio | Puerto | URL |
|----------|--------|-----|
| Backend API | 8000 | http://localhost:8000 |
| API Docs (Swagger) | 8000 | http://localhost:8000/docs |
| Frontend (Vite) | 5173 | http://localhost:5173 |
| PostgreSQL | 5432 | localhost:5432 |
| pgAdmin | 5050 | http://localhost:5050 |
| Produccion (Nginx) | 80 | http://localhost |

## Modelos de Datos

### User
| Campo | Tipo | Descripcion |
|-------|------|-------------|
| id | UUID | Identificador unico |
| email | string | Email unico |
| password_hash | string | Hash de la contrasena |
| created_at | datetime | Fecha de creacion |

### Transaction
| Campo | Tipo | Descripcion |
|-------|------|-------------|
| id | UUID | Identificador unico |
| user_id | UUID (FK) | Referencia al usuario |
| type | enum | `ingreso` o `egreso` |
| amount | decimal | Monto (siempre positivo) |
| concept | string | Concepto de la transaccion |
| category | string | Categoria (opcional) |
| date | datetime | Fecha de la transaccion |
| raw_message | text | SMS original (opcional) |
| balance | decimal | Saldo despues de la transaccion |
| created_at | datetime | Fecha de registro |

## Produccion

### Despliegue

```bash
# 1. Configurar .env con valores de produccion
# 2. Construir imagenes optimizadas
task prod:build

# 3. Levantar servicios
task prod:start

# 4. Verificar salud
task prod:health
```

### Caracteristicas de produccion

- **Backend:** Gunicorn con 4 workers Uvicorn
- **Frontend:** Build estatico servido por Nginx
- **Nginx:** Gzip, cache headers, proxy a API, SPA fallback
- **Redes:** Backend en red interna (sin acceso externo directo)
- **Recursos:** Limites de CPU y memoria por servicio
- **Logging:** JSON con rotacion (max 10MB, 5 archivos)
- **Health checks:** Monitoreo automatico de todos los servicios

## Troubleshooting

| Problema | Causa | Solucion |
|----------|-------|----------|
| Puerto 5432 ocupado | PostgreSQL local corriendo | `sudo systemctl stop postgresql` |
| Puerto 8000 ocupado | Otro proceso en el puerto | `lsof -i :8000` y detenerlo |
| Hot-reload no funciona | Problema con bind mount | Verificar volumenes en `docker-compose.yml` |
| Backend no conecta a DB | Postgres no esta listo | Esperar health check: `task dev:logs` |
| Error de CORS | Origen no permitido | Agregar URL en `CORS_ORIGINS` en `.env` |
| Migraciones fallan | Modelos cambiaron sin migracion | `task db:migration -- 'descripcion'` |
| pgAdmin no aparece | Perfil no activado | Usar `task dev:pgadmin` |
| Imagenes muy grandes | Cache de Docker | `task build:clean` |
| Balance descuadrado | Edicion/eliminacion sin recalculo | Ejecutar recalculo de balances |

## Convenciones

### Commits (Conventional Commits)

```
feat: anadir endpoint de estadisticas mensuales
fix: corregir calculo de balance en eliminacion
docs: actualizar README
refactor: simplificar parser de SMS
test: anadir tests para autenticacion
```

### Branches

```
main              # Produccion
develop           # Desarrollo
feature/nombre    # Nueva funcionalidad
fix/nombre        # Correccion de bug
hotfix/nombre     # Fix urgente
```

## Licencia

MIT
