@echo off
cd /d "%~dp0"
if not exist "index.html" (
    echo ERROR: index.html not found in %~dp0
    pause
    exit /b 1
)
echo Starting local server in %~dp0
start "PLC Simulator" cmd /k "python -m http.server 8080"
start "" "http://localhost:8080"
echo If browser does not open, visit http://localhost:8080
echo Press any key to close this window.
pause
