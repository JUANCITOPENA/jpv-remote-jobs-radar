@echo off
chcp 65001 >nul
title JPV REMOTE JOBS RADAR - ACTUALIZADOR EN TIEMPO REAL
color 0A
echo =========================================================================
echo    🚀 JPV REMOTE CAREER RADAR - MOTOR DE DETECCIÓN & PUSH MÓVIL
echo    Ing. Juancito Peña Vizcaíno ^| 100%% Remoto ^| Scoring IA
echo =========================================================================
echo.
cd /d "%~dp0"
python radar_engine\job_radar_engine.py
echo.
echo =========================================================================
echo  [✓] Detección completada. Datos actualizados en ./data/
echo =========================================================================
pause
