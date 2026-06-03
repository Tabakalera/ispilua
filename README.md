# Ispilua / Espejo Tabakalera — Web

Aplicación web para la instalación interactiva del Espejo Tabakalera.

## Requisitos

- Node.js 18 o superior
- npm

## Instalación

```bash
cd ispilua-web
npm install
```

## Configuración

Copia el archivo de ejemplo y ajusta los valores:

```bash
cp .env.example .env
```

Variables disponibles:

| Variable        | Valor por defecto          | Descripción                              |
|-----------------|---------------------------|------------------------------------------|
| PORT            | 3000                      | Puerto del servidor                      |
| DATABASE_PATH   | ./data/ispilua.sqlite     | Ruta al fichero SQLite                   |
| PI_API_KEY      | change_me_super_secret    | API key para los endpoints de Raspberry  |
| NODE_ENV        | development               | Entorno                                  |

## Desarrollo

```bash
npm run dev
```

Abre `http://localhost:3000/` en el navegador.

## Producción

```bash
npm start
```

---

## Endpoints

### Públicos

| Método | Ruta               | Descripción                      |
|--------|--------------------|----------------------------------|
| GET    | /                  | Formulario web                   |
| POST   | /api/submissions   | Envío de datos + crea orden      |

**POST /api/submissions** — body JSON:

```json
{
  "name": "Ana",
  "age": 34,
  "email": "ana@example.com",
  "privacyAccepted": true
}
```

Respuesta de éxito:

```json
{
  "ok": true,
  "message": "Datos enviados correctamente",
  "bluetoothWindowSeconds": 60
}
```

### Privados (requieren cabecera `x-api-key`)

| Método | Ruta                          | Descripción                          |
|--------|-------------------------------|--------------------------------------|
| GET    | /api/pi/next-command          | Devuelve y reclama la siguiente orden|
| POST   | /api/pi/command/:id/complete  | Marca una orden como completada      |
| POST   | /api/pi/command/:id/error     | Marca una orden como error           |

---

## Prueba rápida con curl

```bash
# 1. Enviar formulario
curl -s -X POST http://localhost:3000/api/submissions \
  -H "Content-Type: application/json" \
  -d '{"name":"Ana","age":34,"email":"ana@example.com","privacyAccepted":true}'

# 2. Consultar siguiente orden (sin API key → 401)
curl -s http://localhost:3000/api/pi/next-command

# 3. Consultar siguiente orden (con API key)
curl -s http://localhost:3000/api/pi/next-command \
  -H "x-api-key: change_me_super_secret"

# 4. Marcar orden como completada (sustituye 1 por el id recibido)
curl -s -X POST http://localhost:3000/api/pi/command/1/complete \
  -H "x-api-key: change_me_super_secret"
```

---

## Estructura

```
ispilua-web/
  package.json
  .env.example
  .gitignore
  README.md
  src/
    server.js
    db/
      database.js
      init.js
    routes/
      public.routes.js
      api.routes.js
      pi.routes.js
    middleware/
      requirePiApiKey.js
      errorHandler.js
    services/
      submissionService.js
      commandService.js
    validators/
      submissionValidator.js
  public/
    index.html
    styles.css
    app.js
  data/
    .gitkeep
```
