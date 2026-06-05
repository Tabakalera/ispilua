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

---

## Prueba de emparejamiento Bluetooth (`bluetooth_pairing_test.py`)

Script independiente que abre una ventana Bluetooth de 60 segundos y acepta
automáticamente cualquier solicitud de pairing, sin necesidad de escribir "yes"
en consola. Las conexiones activas no se interrumpen al cerrar la ventana.

### Dependencias del sistema (solo Raspberry Pi OS)

Este script usa D-Bus para comunicarse con BlueZ. Las librerías necesarias
**no se pueden instalar con pip** — requieren paquetes del sistema:

```bash
sudo apt update
sudo apt install python3-dbus python3-gi
```

`pip install -r requirements.txt` instala el resto (`requests`, `python-dotenv`).
No añadas `dbus-python` al pip install en Raspberry Pi — fallará al compilar.

### Ejecución

El script necesita acceso al bus D-Bus del sistema (normalmente requiere `sudo`
o pertenecer al grupo `bluetooth`):

```bash
sudo python3 bluetooth_pairing_test.py
```

### Salida esperada

```
[BT]    Adaptador encontrado: /org/bluez/hci0
[AGENT] Agente registrado en /ispilua/agent (capacidad: DisplayYesNo)
[BT]    Adaptador: powered=on  alias=ISPILUA  pairable=on  discoverable=on
[BT]    Ventana Bluetooth abierta durante 60 segundos.
[BT]    El dispositivo se anuncia como 'ISPILUA'. Conéctate desde tu móvil.

[AGENT] RequestConfirmation: dispositivo=/org/bluez/hci0/dev_XX_XX... passkey=123456
[AGENT] Confirmación aceptada automáticamente
[AGENT] AuthorizeService: dispositivo=... uuid=0000110b-...
[AGENT] Servicio autorizado automáticamente

[BT]    Ventana Bluetooth cerrada (discoverable=off, pairable=off)
[BT]    Las conexiones activas se mantienen. La música sigue sonando.
[AGENT] Agente desregistrado.
[BT]    Script finalizado.
```

### Flujo interno

```
script                            BlueZ (bluetoothd)         Móvil
  │                                      │                     │
  ├─ RegisterAgent(DisplayYesNo) ──────► │                     │
  ├─ Adapter: discoverable=on ─────────► │                     │
  │                                      │ ◄── scan ─────────── │
  │                                      │ ◄── connect request ─ │
  │ ◄── RequestConfirmation(passkey) ─── │                     │
  ├─ return (acepta) ──────────────────► │                     │
  │                                      │ ◄── AuthorizeService ─ │
  │ ◄── AuthorizeService(uuid) ──────── │                     │
  ├─ return (acepta) ──────────────────► │                     │
  │                                      │ ──── conectado ──────► │
  │  (60 segundos)                       │                     │
  ├─ Adapter: discoverable=off ────────► │                     │
  │  (conexión activa se mantiene)       │                     │
```

---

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
