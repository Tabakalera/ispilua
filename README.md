# Ispilua / Espejo Tabakalera — Web

Aplicación web para la instalación interactiva del Espejo Tabakalera.

## Requisitos

- **Node.js 22 o superior** (se usa la API SQLite experimental incorporada en Node, activada con `--experimental-sqlite`)
- npm

## Instalación

```bash
cd ispilua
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

> **Reverse proxy**: `server.js` incluye `app.set('trust proxy', 1)` pensado para despliegue detrás de Nginx u otro proxy inverso. Si el servidor escucha directamente en internet, elimina o ajusta esa línea.

> **Rate limiter**: el endpoint `POST /api/submissions` permite 10 envíos por minuto por IP. En producción, si el público comparte una misma WiFi/NAT revisa este límite en `src/routes/api.routes.js` (`windowMs` y `max`).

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
  "surname": "García",
  "birthDate": "1990-05-20",
  "email": "ana@example.com",
  "privacyAccepted": true,
  "phone": "+34 600 000 000",
  "postalCode": "01001",
  "country": "ES",
  "city": "Vitoria-Gasteiz",
  "newsletter": true,
  "newsletterLangs": ["es"],
  "newsletterTopics": ["general"]
}
```

Campos obligatorios: `name`, `surname`, `birthDate`, `email`, `privacyAccepted`.
El resto son opcionales.

Respuesta de éxito:

```json
{
  "ok": true,
  "message": "Datos enviados correctamente",
  "bluetoothWindowSeconds": 60
}
```

### Privados — Raspberry Pi (requieren cabecera `x-api-key: $PI_API_KEY`)

| Método | Ruta                          | Descripción                          |
|--------|-------------------------------|--------------------------------------|
| GET    | /api/pi/next-command          | Devuelve y reclama la siguiente orden|
| POST   | /api/pi/command/:id/complete  | Marca una orden como completada      |
| POST   | /api/pi/command/:id/error     | Marca una orden como error           |

### Privados — Integración (requieren cabecera `x-api-key: $INTEGRATION_API_KEY`)

| Método | Ruta                          | Descripción                          |
|--------|-------------------------------|--------------------------------------|
| GET    | /api/integrations/submissions | Lista registros del formulario       |

**GET /api/integrations/submissions** — parámetros de query opcionales:

| Parámetro  | Tipo   | Descripción                                              |
|------------|--------|----------------------------------------------------------|
| `after_id` | número | Devuelve sólo registros con `id` mayor que este valor    |
| `limit`    | número | Máximo de registros por página (por defecto 100, máx 500)|
| `from`     | ISO 8601 | Filtra registros con `created_at >= from`              |
| `to`       | ISO 8601 | Filtra registros con `created_at <= to`                |

Respuesta:

```json
{
  "ok": true,
  "items": [
    {
      "id": 1,
      "name": "Ana",
      "surname": "García",
      "birth_date": "1990-05-20",
      "email": "ana@example.com",
      "phone": "+34 600 000 000",
      "postal_code": "01001",
      "country": "ES",
      "city": "Vitoria-Gasteiz",
      "newsletter": true,
      "newsletter_langs": ["es"],
      "newsletter_topics": ["general"],
      "privacy_accepted": true,
      "created_at": "2026-06-03T10:00:00.000Z"
    }
  ],
  "next_after_id": 1
}
```

`next_after_id` es el `id` del último elemento devuelto si hay más páginas, o `null` si se ha llegado al final. Úsalo como `after_id` en la siguiente llamada para paginar.

---

## Prueba rápida con curl

```bash
# 1. Enviar formulario
curl -s -X POST http://localhost:3000/api/submissions \
  -H "Content-Type: application/json" \
  -d '{"name":"Ana","surname":"García","birthDate":"1990-05-20","email":"ana@example.com","privacyAccepted":true,"newsletter":false}'

# 2. Consultar siguiente orden (sin API key → 401)
curl -s http://localhost:3000/api/pi/next-command

# 3. Consultar siguiente orden (con API key)
curl -s http://localhost:3000/api/pi/next-command \
  -H "x-api-key: change_me_super_secret"

# 4. Marcar orden como completada (sustituye 1 por el id recibido)
curl -s -X POST http://localhost:3000/api/pi/command/1/complete \
  -H "x-api-key: change_me_super_secret"

# 5. Extraer todos los registros (primera página, 100 por defecto)
curl -s http://localhost:3000/api/integrations/submissions \
  -H "x-api-key: change_me_integration_secret"

# 6. Paginación: registros con id > 50, de 200 en 200
curl -s "http://localhost:3000/api/integrations/submissions?after_id=50&limit=200" \
  -H "x-api-key: change_me_integration_secret"

# 7. Filtrar por rango de fechas
curl -s "http://localhost:3000/api/integrations/submissions?from=2026-06-01T00:00:00Z&to=2026-06-30T23:59:59Z" \
  -H "x-api-key: change_me_integration_secret"

# 8. Sin API key → 401
curl -s http://localhost:3000/api/integrations/submissions
```

---

## Estructura

```
ispilua/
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
