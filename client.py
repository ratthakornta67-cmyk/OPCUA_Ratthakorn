"""
Minimal OPC UA client example using python-opcua
Run: python client.py
"""
import logging
from opcua import Client

logging.basicConfig(level=logging.INFO)
log = logging.getLogger("opcua_client")


def main():
    url = "opc.tcp://localhost:4840/OPCUA_Ratthakorn/server/"
    client = Client(url)
    try:
        client.connect()
        log.info("Connected to %s", url)
        root = client.get_root_node()
        objects = client.get_objects_node()
        for obj in objects.get_children():
            for child in obj.get_children():
                try:
                    val = child.get_value()
                    print(child, "=", val)
                except Exception:
                    pass
    except Exception as e:
        log.exception("Client error: %s", e)
    finally:
        client.disconnect()
        log.info("Disconnected")

if __name__ == '__main__':
    main()
