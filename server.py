"""
Minimal OPC UA server example using python-opcua
Run: python server.py
"""
import logging
import time
from opcua import Server

logging.basicConfig(level=logging.INFO)
log = logging.getLogger("opcua_server")

def main():
    server = Server()
    server.set_endpoint("opc.tcp://0.0.0.0:4840/OPCUA_Ratthakorn/server/")
    uri = "http://ratthakornta67-cmyk.github.io/OPCUA_Ratthakorn"
    idx = server.register_namespace(uri)

    objects = server.get_objects_node()
    myobj = objects.add_object(idx, "Device")
    temperature = myobj.add_variable(idx, "Temperature", 25.0)
    temperature.set_writable()

    server.start()
    try:
        log.info("Server started at %s", server.endpoint.geturl())
        while True:
            # update variable
            val = temperature.get_value()
            temperature.set_value(round(val + 0.1, 2))
            time.sleep(1)
    except KeyboardInterrupt:
        log.info("Shutting down server")
    finally:
        server.stop()

if __name__ == '__main__':
    main()
