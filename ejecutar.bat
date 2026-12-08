@echo off
REM ============================================================
REM  Ejecuta la prueba E2E de SauceDemo y genera el reporte Serenity
REM  Uso: ejecutar.bat            (modo headless)
REM       ejecutar.bat visible    (muestra el navegador)
REM ============================================================
setlocal
cd /d "%~dp0"

REM Usa los certificados del sistema operativo (necesario detrás de proxies corporativos)
set NODE_OPTIONS=--use-system-ca

set HEADLESS=true
if /I "%1"=="visible" set HEADLESS=false

call mvnw.cmd -B clean verify -Dplaywright.headless=%HEADLESS%
set RESULTADO=%ERRORLEVEL%

if exist "target\site\serenity\index.html" (
    if exist "reportes\serenity" rmdir /s /q "reportes\serenity"
    xcopy /e /i /q /y "target\site\serenity" "reportes\serenity" >nul
    if exist "target\cucumber-reports" xcopy /e /i /q /y "target\cucumber-reports" "reportes\cucumber" >nul
    echo.
    echo Reporte Serenity: %CD%\reportes\serenity\index.html
    echo Resumen:          %CD%\reportes\serenity\serenity-summary.html
)

exit /b %RESULTADO%
