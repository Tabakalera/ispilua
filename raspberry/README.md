# Ispilua — Cliente Raspberry Pi (fake)

Script de prueba que simula el comportamiento de la Raspberry Pi sin activar
Bluetooth ni ningún hardware real.

## Requisitos

- Python 3.9 o superior
- pip

## Instalación

```bash
cd raspberry
pip install -r requirements.txt
```

## Configuración

```bash
cp .env.example .env
```

Edita `.env`:

| Variable                  | Valor por defecto          | Descripción                         |
|---------------------------|---------------------------|-------------------------------------|
| `ISPILUA_API_BASE_URL`    | `http://localhost:3000`   | URL base del servidor web           |
| `PI_API_KEY`              | `change_me_super_secret`  | Debe coincidir con el `.env` del servidor |
| `POLL_INTERVAL_SECONDS`   | `3`                       | Segundos entre consultas a la API   |

## Uso

Con el servidor Node corriendo (`npm run dev`), ejecuta en otra terminal:

```bash
python raspberry_client.py
```

Salida esperada sin órdenes pendientes:

```
[INIT] Conectando a http://localhost:3000
[INIT] Intervalo de polling: 3s — Ctrl+C para salir

No hay órdenes pendientes
No hay órdenes pendientes
...
```

Salida cuando llega una orden (tras enviar el formulario web):

```
[CMD #7] Orden recibida: ACTIVATE_BLUETOOTH
[CMD #7] Simulando activación Bluetooth durante 60 segundos...
[CMD #7] Completado.
```

Si algo falla durante la ejecución, el script llama automáticamente a
`POST /api/pi/command/:id/error` con el mensaje de error.

## Flujo

```
script                         servidor
  │                               │
  ├─ GET /api/pi/next-command ──► │
  │ ◄── { command: null } ────── │  → "No hay órdenes pendientes"
  │                               │
  │  (usuario envía formulario)   │
  │                               │
  ├─ GET /api/pi/next-command ──► │
  │ ◄── { command: { id, ... }} ─ │  → orden claimed en BD
  │                               │
  │  time.sleep(seconds)          │
  │                               │
  ├─ POST /command/:id/complete ► │  → orden completed en BD
```
