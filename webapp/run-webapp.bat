@echo off
cd /d "%~dp0"
echo Opening PLC Network Simulator...
if exist "index.html" (
    start "" "index.html"
    echo.
    echo>>^&2 "If the page does not work in the browser, use the Python local server:"
    echo>>^&2 "  python -m http.server 8080"
    echo>>^&2 "Then open http://localhost:8080"
) else (
    echo ERROR: index.html not found in %~dp0
)
pause
