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
  -d '{"name":"Ana","surname":"García","birthDate":"1990-05-20","email":"ana@example.com","privacyAccepted":true,"newsletter":false}'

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
