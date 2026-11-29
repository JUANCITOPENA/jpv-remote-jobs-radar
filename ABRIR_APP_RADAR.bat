@echo off
chcp 65001 >nul
title JPV REMOTE CAREER RADAR - FLUTTER WEB / MOBILE APP
color 0B
echo =========================================================================
echo    📱 JPV REMOTE CAREER RADAR - INICIANDO APLICACIÓN FLUTTER
echo    Estilo: Neo-Brutalist Anime Minimalista ^| High Impact
echo =========================================================================
echo.
cd /d "%~dp0"
echo [*] Iniciando servidor web local para la aplicacion...
start http://localhost:8080
python -m http.server 8080 --directory build\web
