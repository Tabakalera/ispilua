"""
Ispilua - Raspberry Pi fake client (no Bluetooth, no hardware).
Polls the API for pending commands and simulates execution with time.sleep.
"""

import os
import time
import json
import requests
from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), ".env"))

API_BASE     = os.getenv("ISPILUA_API_BASE_URL", "http://localhost:3000").rstrip("/")
API_KEY      = os.getenv("PI_API_KEY", "")
POLL_SECONDS = int(os.getenv("POLL_INTERVAL_SECONDS", "3"))

HEADERS = {
    "x-api-key":   API_KEY,
    "Content-Type": "application/json",
}


def poll_next_command():
    resp = requests.get(f"{API_BASE}/api/pi/next-command", headers=HEADERS, timeout=10)
    resp.raise_for_status()
    return resp.json().get("command")


def complete_command(command_id):
    resp = requests.post(
        f"{API_BASE}/api/pi/command/{command_id}/complete",
        headers=HEADERS,
        timeout=10,
    )
    resp.raise_for_status()


def error_command(command_id, message):
    requests.post(
        f"{API_BASE}/api/pi/command/{command_id}/error",
        headers=HEADERS,
        json={"error": message},
        timeout=10,
    )


def handle_command(command):
    command_id   = command["id"]
    command_type = command["type"]
    payload      = command.get("payload", {})

    if command_type == "ACTIVATE_BLUETOOTH":
        seconds = int(payload.get("seconds", 60))
        print(f"[CMD #{command_id}] Simulando activación Bluetooth durante {seconds} segundos...")

        try:
            time.sleep(seconds)
            complete_command(command_id)
            print(f"[CMD #{command_id}] Completado.")
        except Exception as exc:
            error_command(command_id, str(exc))
            print(f"[CMD #{command_id}] Error: {exc}")
    else:
        msg = f"Tipo de orden desconocido: {command_type}"
        print(f"[CMD #{command_id}] {msg}")
        error_command(command_id, msg)


def main():
    print(f"[INIT] Conectando a {API_BASE}")
    print(f"[INIT] Intervalo de polling: {POLL_SECONDS}s — Ctrl+C para salir\n")

    while True:
        try:
            command = poll_next_command()

            if command is None:
                print("No hay órdenes pendientes")
            else:
                print(f"[CMD #{command['id']}] Orden recibida: {command['type']}")
                handle_command(command)

        except requests.exceptions.ConnectionError:
            print("[ERROR] No se puede conectar con el servidor. Reintentando...")
        except requests.exceptions.HTTPError as exc:
            print(f"[ERROR] Respuesta HTTP inesperada: {exc}")
        except Exception as exc:
            print(f"[ERROR] {exc}")

        time.sleep(POLL_SECONDS)


if __name__ == "__main__":
    main()
