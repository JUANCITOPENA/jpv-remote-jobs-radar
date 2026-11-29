# ⚡ JPV REMOTE CAREER RADAR & NEWS RADAR (FLUTTER + PYTHON AI)

Aplicación multiplataforma de vanguardia para detección continua de vacantes **100% remotas**, curación de noticias del mercado tech y salarios, algoritmo de afinidad semántica por IA para el perfil de **Ing. Juancito Peña Vizcaíno**, y sistema de **notificaciones push directas al teléfono móvil**.

---

## 🎨 ESTÉTICA VISUAL: NEO-BRUTALIST ANIME MINIMALISTA
- **Bordes Canónicos**: 2.5px - 3.0px sólidos negros (`#000000`).
- **Sombras de Bloque Duras**: 4px y 6px `#000000` sin desenfoque (*zero blur*).
- **Paleta Cyber / Anime de Alto Contraste (WCAG 2.2 AAA)**:
  - `Cyber Crimson / Akatsuki Red (#FF2A55)`: Match crítico Tier S y alertas prioritarias.
  - `Miku Neon Cyan (#00F0FF)`: Tier A y acentos de navegación activos.
  - `Mecha Yellow (#FFE600)`: Transparencia salarial y botones de acción.
  - `Evangelion Unit Purple (#A855F7)`: Categorías de noticias y tendencias de mercado.
  - `Radar Active Green (#10B981)`: Sello inmutable de **100% REMOTO EXCLUSIVO**.
- **Microinteracciones Físicas**: Botones con efecto de presión háptica `translate(2.5, 2.5)` que colapsan la sombra a 0.

---

## 🧠 ARQUITECTURA DEL SISTEMA Y FLUJO DE DATOS

```
[Portales Públicos] (Remotive API, Arbeitnow API, HackerNews, Tech Feeds)
         │
         ▼
[Radar Engine en Python 3.14] (`radar_engine/job_radar_engine.py`)
         ├─► Filtro Booleano Estricto: 100% Remoto (Descarta Híbridos / Presenciales)
         ├─► Motor de Scoring IA: Ponderación contra Perfil JPV (Data, Fullstack, BI, Flutter, AI)
         ├─► Clasificación en Tiers:
         │     • 🔥 TIER S (Score >= 85%): Match Épico
         │     • ⚡ TIER A (Score 70-84%): Alta Afinidad
         │     • 🎯 TIER B (Score 50-69%): Compatible
         └─► Exportación JSON Normalizada (`data/remote_jobs.json`, `data/tech_news.json`)
         │
         ▼
[Dispatcher de Notificaciones Móviles] (`radar_engine/notification_dispatcher.py`)
         ├─► Firebase Cloud Messaging (FCM): Alertas push a la App Android / iOS
         └─► Telegram Bot Dispatcher: Alerta inmediata con Markdown y link 1-clic al celular
         │
         ▼
[Cliente Flutter Multiplataforma] (`lib/`)
         ├─► Radar de Empleos con Bento Grid, filtros por Tiers y buscador reactivo
         ├─► Radar de Noticias Tech, salarios y tendencias de contratación
         ├─► Dashboard de Perfil JPV y configuración de compuertas push
         └─► Persistencia de Favoritos y seguimiento de postulaciones enviadas
```

---

## 🚀 EJECUCIÓN RÁPIDA (1-CLIC)

1. **Actualizar Empleos y Disparar Escaneo**:
   - Doble clic en `ACTUALIZAR_EMPLEOS_RADAR.bat`
   - O ejecutar: `python radar_engine/job_radar_engine.py`

2. **Abrir la Aplicación en Pantalla**:
   - Doble clic en `ABRIR_APP_RADAR.bat`
   - Se abrirá automáticamente en tu navegador en `http://localhost:8080` con soporte responsive completo (móvil, tablet y escritorio).

3. **Compilar APK Nativo para Teléfono Android**:
   ```bash
   flutter build apk --release
   ```

---

## 📋 PERFIL DE MATCHING INTEGRADO (ING. JUANCITO PEÑA)
- **Data & Business Intelligence**: Data Architect, Power BI, DAX avanzado, Kimball Star Schema, SQL Server, PostgreSQL, BigQuery.
- **Full Stack & Mobile**: Flutter, Dart, Python, .NET/C#, FastAPI, React, Next.js, Docker.
- **Inteligencia Artificial**: Prompt Engineering, LLMs, Gemini 3.x, GenAI, Agentes Autónomos.
- **Ubicación Requerida**: 100% Remoto (Worldwide, LATAM o US Remote compatible).
