OPCUA_Ratthakorn — Python OPC UA starter

Contents:
- `server.py` — minimal OPC UA server (python-opcua)
- `client.py` — minimal client that reads variables
- `requirements.txt` — `opcua` dependency

Quick start (PowerShell):

```powershell
cd guss\OPCUA_Ratthakorn
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python server.py    # in terminal A
python client.py    # in terminal B
```

Notes:
- If `python` isn't found, install Python 3.10+ and add to PATH.
- Adjust the endpoint URL/port in `server.py` if needed.
