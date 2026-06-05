#!/usr/bin/env python3
"""
bluetooth_pairing_test.py

Script de prueba de emparejamiento Bluetooth automático para Ispilua.

Abre una ventana de 60 segundos durante la cual cualquier móvil puede
emparejarse con la Raspberry Pi sin confirmación manual. Usa un agente
BlueZ que acepta automáticamente todas las solicitudes de pairing y
autorización de servicio (A2DP, AVRCP, etc.).

Las conexiones activas NO se interrumpen al cerrar la ventana.

Uso:
    sudo python3 bluetooth_pairing_test.py

Requiere:
    sudo apt install python3-dbus python3-gi
"""

import sys
import threading
import time

import dbus
import dbus.mainloop.glib
import dbus.service
from gi.repository import GLib

# ─── Configuración ────────────────────────────────────────────────────────────

ALIAS          = "ISPILUA"
WINDOW_SECONDS = 60
AGENT_PATH     = "/ispilua/agent"

# NoInputNoOutput: activa el modelo SSP "Just Works".
# BlueZ empareja sin passkey ni confirmación. RequestConfirmation no se llama.
# El agente sigue siendo necesario para AuthorizeService (perfil A2DP/audio).
CAPABILITY = "NoInputNoOutput"

# ─── Agente BlueZ ─────────────────────────────────────────────────────────────

class AutoAcceptAgent(dbus.service.Object):
    """
    Agente BlueZ que acepta automáticamente todas las solicitudes de pairing
    y autorización de servicio, replicando lo que haría un "yes" manual.
    """

    @dbus.service.method("org.bluez.Agent1", in_signature="", out_signature="")
    def Release(self):
        print("[AGENT] Release — agente liberado por BlueZ")

    @dbus.service.method("org.bluez.Agent1", in_signature="ou", out_signature="")
    def RequestConfirmation(self, device, passkey):
        """Passkey mostrado en el móvil: se acepta automáticamente."""
        print(f"[AGENT] RequestConfirmation: dispositivo={device} passkey={passkey:06d}")
        print("[AGENT] Confirmación aceptada automáticamente")
        return  # devolver sin excepción = aceptar

    @dbus.service.method("org.bluez.Agent1", in_signature="o", out_signature="")
    def RequestAuthorization(self, device):
        """Autorización de emparejamiento genérica: se acepta automáticamente."""
        print(f"[AGENT] RequestAuthorization: dispositivo={device}")
        print("[AGENT] Autorización aceptada automáticamente")
        return

    @dbus.service.method("org.bluez.Agent1", in_signature="os", out_signature="")
    def AuthorizeService(self, device, uuid):
        """Autorización de servicio (A2DP, AVRCP, etc.): se acepta automáticamente."""
        print(f"[AGENT] AuthorizeService: dispositivo={device} uuid={uuid}")
        print("[AGENT] Servicio autorizado automáticamente")
        return

    @dbus.service.method("org.bluez.Agent1", in_signature="o", out_signature="u")
    def RequestPasskey(self, device):
        """Solicitado en perfiles legacy. Devuelve 000000."""
        print(f"[AGENT] RequestPasskey: dispositivo={device} → devolviendo 000000")
        return dbus.UInt32(0)

    @dbus.service.method("org.bluez.Agent1", in_signature="o", out_signature="s")
    def RequestPinCode(self, device):
        """PIN legacy (perfiles serie/HFP antiguos). Devuelve '0000'."""
        print(f"[AGENT] RequestPinCode: dispositivo={device} → devolviendo '0000'")
        return "0000"

    @dbus.service.method("org.bluez.Agent1", in_signature="ouq", out_signature="")
    def DisplayPasskey(self, device, passkey, entered):
        """Informativo: muestra el passkey en consola (sin acción requerida)."""
        print(f"[AGENT] DisplayPasskey: dispositivo={device} passkey={passkey:06d} introducido={entered}")

    @dbus.service.method("org.bluez.Agent1", in_signature="os", out_signature="")
    def DisplayPinCode(self, device, pincode):
        print(f"[AGENT] DisplayPinCode: dispositivo={device} pin={pincode}")

    @dbus.service.method("org.bluez.Agent1", in_signature="", out_signature="")
    def Cancel(self):
        print("[AGENT] Cancel — solicitud cancelada por BlueZ")


# ─── Adaptador Bluetooth ──────────────────────────────────────────────────────

def get_adapter(bus):
    """Obtiene el primer adaptador Bluetooth disponible vía D-Bus ObjectManager."""
    manager = dbus.Interface(
        bus.get_object("org.bluez", "/"),
        "org.freedesktop.DBus.ObjectManager",
    )
    objects = manager.GetManagedObjects()
    for path, ifaces in objects.items():
        if "org.bluez.Adapter1" in ifaces:
            return bus.get_object("org.bluez", path), path
    return None, None


def set_adapter_props(adapter_obj, powered=True, pairable=True, discoverable=True):
    props = dbus.Interface(adapter_obj, "org.freedesktop.DBus.Properties")
    props.Set("org.bluez.Adapter1", "Powered",      dbus.Boolean(powered))
    props.Set("org.bluez.Adapter1", "Pairable",     dbus.Boolean(pairable))
    props.Set("org.bluez.Adapter1", "Discoverable", dbus.Boolean(discoverable))


def open_window(adapter_obj):
    """Enciende el adaptador, pone el alias y activa discoverable/pairable."""
    props = dbus.Interface(adapter_obj, "org.freedesktop.DBus.Properties")

    props.Set("org.bluez.Adapter1", "Powered", dbus.Boolean(True))
    time.sleep(0.3)  # breve pausa para que el adaptador arranque

    # Alias visible desde el móvil
    props.Set("org.bluez.Adapter1", "Alias", dbus.String(ALIAS))

    set_adapter_props(adapter_obj, powered=True, pairable=True, discoverable=True)

    print(f"[BT] Adaptador: powered=on  alias={ALIAS}  pairable=on  discoverable=on")
    print(f"[BT] Ventana Bluetooth abierta durante {WINDOW_SECONDS} segundos.")
    print(f"[BT] El dispositivo se anuncia como '{ALIAS}'. Conéctate desde tu móvil.\n")


def close_window(adapter_obj):
    """Desactiva discoverable y pairable. No interrumpe conexiones activas."""
    set_adapter_props(adapter_obj, powered=True, pairable=False, discoverable=False)
    print("\n[BT] Ventana Bluetooth cerrada (discoverable=off, pairable=off)")
    print("[BT] Las conexiones activas se mantienen. La música sigue sonando.")


# ─── Temporizador ─────────────────────────────────────────────────────────────

def window_timer(adapter_obj, loop):
    """Hilo que espera WINDOW_SECONDS y luego cierra la ventana y el loop."""
    time.sleep(WINDOW_SECONDS)
    close_window(adapter_obj)
    loop.quit()


# ─── Main ─────────────────────────────────────────────────────────────────────

def main():
    # Inicializar el bucle principal de GLib como loop por defecto para D-Bus
    dbus.mainloop.glib.DBusGMainLoop(set_as_default=True)
    bus = dbus.SystemBus()

    # Obtener adaptador
    adapter_obj, adapter_path = get_adapter(bus)
    if adapter_obj is None:
        print("[ERROR] No se encontró ningún adaptador Bluetooth. ¿Está activado?")
        sys.exit(1)
    print(f"[BT] Adaptador encontrado: {adapter_path}")

    # Registrar agente automático
    agent = AutoAcceptAgent(bus, AGENT_PATH)
    agent_manager = dbus.Interface(
        bus.get_object("org.bluez", "/org/bluez"),
        "org.bluez.AgentManager1",
    )
    agent_manager.RegisterAgent(AGENT_PATH, CAPABILITY)
    agent_manager.RequestDefaultAgent(AGENT_PATH)
    print(f"[AGENT] Agente registrado en {AGENT_PATH} (capacidad: {CAPABILITY})")

    # Abrir ventana Bluetooth
    open_window(adapter_obj)

    # Lanzar temporizador en hilo separado
    loop = GLib.MainLoop()
    timer = threading.Thread(target=window_timer, args=(adapter_obj, loop), daemon=True)
    timer.start()

    # Bucle principal (gestiona eventos D-Bus / BlueZ)
    try:
        loop.run()
    except KeyboardInterrupt:
        print("\n[BT] Interrumpido por el usuario.")
        close_window(adapter_obj)

    # Limpiar agente
    try:
        agent_manager.UnregisterAgent(AGENT_PATH)
        print("[AGENT] Agente desregistrado.")
    except Exception:
        pass

    print("[BT] Script finalizado.")


if __name__ == "__main__":
    main()
