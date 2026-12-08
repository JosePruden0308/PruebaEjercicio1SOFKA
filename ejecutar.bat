@echo off
REM ============================================================
REM  Ejecuta la prueba E2E de SauceDemo y genera el reporte Serenity BDD
REM  Uso: ejecutar.bat            (modo headless)
REM       ejecutar.bat visible    (muestra el navegador)
REM ============================================================
setlocal
cd /d "%~dp0"

REM Usa los certificados del sistema operativo (necesario detrás de proxies corporativos)
set NODE_OPTIONS=--use-system-ca

set HEADLESS=true
if /I "%1"=="visible" set HEADLESS=false

if not exist "node_modules" (
    call npm ci || exit /b 1
)
call npm run browsers || exit /b 1

call npm test
set RESULTADO=%ERRORLEVEL%

if exist "target\site\serenity\index.html" (
    if exist "reportes\serenity" rmdir /s /q "reportes\serenity"
    if exist "reportes\playwright" rmdir /s /q "reportes\playwright"
    xcopy /e /i /q /y "target\site\serenity" "reportes\serenity" >nul
    if exist "target\playwright-report" xcopy /e /i /q /y "target\playwright-report" "reportes\playwright" >nul
    echo.
    echo Reporte Serenity: %CD%\reportes\serenity\index.html
    echo Videos:           %CD%\reportes\videos
)

exit /b %RESULTADO%
