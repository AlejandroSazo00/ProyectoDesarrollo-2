# 🏀 Basketball Scoreboard - Docker Separado

Esta guía te permite ejecutar el frontend y backend en contenedores Docker **separados** pero que se comunican entre sí.

## 📋 Requisitos Previos

- Docker Desktop instalado
- Docker Compose instalado

## 🚀 Instrucciones de Ejecución

### Paso 1: Ejecutar Backend (API + Base de Datos)

```bash
# Construir y ejecutar el backend con base de datos
docker-compose -f docker-compose.backend.yml up --build -d

# Verificar que los servicios estén corriendo
docker-compose -f docker-compose.backend.yml ps
```

**Servicios del Backend:**
- 🗄️ **SQL Server**: `localhost:1433`
- 🔧 **Basketball API**: `localhost:5000`
- 📊 **Swagger UI**: `localhost:5000/swagger`

### Paso 2: Ejecutar Frontend (Angular)

```bash
# Construir y ejecutar el frontend (en otra terminal)
docker-compose -f docker-compose.frontend.yml up --build -d

# Verificar que el frontend esté corriendo
docker-compose -f docker-compose.frontend.yml ps
```

**Servicios del Frontend:**
- 🎨 **Angular App**: `localhost:4200`

## 🌐 Acceso a la Aplicación

Una vez que ambos contenedores estén corriendo:

1. **Frontend**: http://localhost:4200
2. **Backend API**: http://localhost:5000/api
3. **Swagger**: http://localhost:5000/swagger

## 🔧 Comandos Útiles

### Ver logs de los servicios:
```bash
# Logs del backend
docker-compose -f docker-compose.backend.yml logs -f

# Logs del frontend
docker-compose -f docker-compose.frontend.yml logs -f
```

### Detener los servicios:
```bash
# Detener backend
docker-compose -f docker-compose.backend.yml down

# Detener frontend
docker-compose -f docker-compose.frontend.yml down
```

### Reiniciar servicios:
```bash
# Reiniciar backend
docker-compose -f docker-compose.backend.yml restart

# Reiniciar frontend
docker-compose -f docker-compose.frontend.yml restart
```

### Limpiar y reconstruir:
```bash
# Limpiar backend (incluye volúmenes de base de datos)
docker-compose -f docker-compose.backend.yml down -v
docker-compose -f docker-compose.backend.yml up --build

# Limpiar frontend
docker-compose -f docker-compose.frontend.yml down
docker-compose -f docker-compose.frontend.yml up --build
```

## 🔗 Comunicación Entre Contenedores

Los contenedores se comunican a través de:

1. **Red Docker**: `basketball-network`
2. **Nombres de contenedores**:
   - Backend: `basketball-api-container`
   - Frontend: `basketball-frontend-container`
   - Base de datos: `basketball-sql-server`

## 📊 Estructura de Archivos Docker

```
Proyecto01/
├── docker-compose.backend.yml     # Backend + Base de datos
├── docker-compose.frontend.yml    # Frontend Angular
├── BasketballScoreboardAPI/
│   └── Dockerfile                 # Imagen del backend
└── basketball-scoreboard/
    ├── Dockerfile                 # Imagen del frontend
    └── nginx.conf                 # Configuración Nginx
```

## 🐛 Solución de Problemas

### Si el frontend no se conecta al backend:
1. Verificar que ambos contenedores estén en la misma red
2. Comprobar que el backend esté corriendo en el puerto 5000
3. Revisar logs: `docker-compose -f docker-compose.backend.yml logs`

### Si la base de datos no se conecta:
1. Esperar a que SQL Server termine de inicializar (puede tomar 1-2 minutos)
2. Verificar el healthcheck: `docker-compose -f docker-compose.backend.yml ps`

### Para resetear la base de datos:
```bash
docker-compose -f docker-compose.backend.yml down -v
docker-compose -f docker-compose.backend.yml up --build
```

## ✅ Verificación de Funcionamiento

1. ✅ Backend corriendo: http://localhost:5000/swagger
2. ✅ Frontend corriendo: http://localhost:4200
3. ✅ Base de datos conectada: Crear un partido desde la app
4. ✅ Comunicación: Los botones del marcador deben funcionar

¡Tu aplicación Basketball Scoreboard ahora está corriendo en contenedores Docker separados! 🎉
