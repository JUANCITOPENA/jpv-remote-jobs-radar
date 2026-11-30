# ⚡ JPV REMOTE CAREER RADAR & NEWS RADAR (FLUTTER + PYTHON AI)
> **Radar Inteligente de Empleos 100% Remotos, Ingesta Multi-API, Conversión Cambiaria DOP y Scoring por IA**  
> **Autor & Arquitecto:** Ing. Juancito Peña Vizcaíno ([@JUANCITOPENA](https://github.com/JUANCITOPENA) / [@JuancitoDevV](https://youtube.com/@JuancitoDevV))  
> **Última Actualización:** 30 de Noviembre de 2026  
> **Estado:** 🟢 100% Funcional, Estable, Auditado y Desplegado en Producción.

---

## 🌐 ENLACES OFICIALES Y DESPLIEGUE EN VIVO

| Entorno | Enlace / URL | Descripción |
| :--- | :--- | :--- |
| **Producción Web (GitHub Pages)** | [https://juancitopena.github.io/jpv-remote-jobs-radar/](https://juancitopena.github.io/jpv-remote-jobs-radar/) | Aplicación web accesible globalmente desde móviles y escritorios |
| **Repositorio GitHub Oficial** | [https://github.com/JUANCITOPENA/jpv-remote-jobs-radar](https://github.com/JUANCITOPENA/jpv-remote-jobs-radar) | Código fuente, motor Python y frontend web |
| **Servidor Local Activo** | [http://localhost:8080](http://localhost:8080) | Servidor local Python sirviendo `build/web` |
| **Lanzador Directo 1-Clic** | `ABRIR_APP_RADAR.bat` | Script batch para iniciar el servidor y abrir el navegador |

---

## 🚀 CARACTERÍSTICAS DE VANGUARDIA (NOVIEMBRE 2026)

### 1. 🎯 Filtrado Estricto de Roles y Jerarquía Técnica de Juancito Peña
- **Erradicación de Roles No Técnicos**: Se eliminaron completamente ofertas ajenas (copywriters, redactores, profesores, reclutadores, enfermeros, vendedores convencionales).
- **Jerarquía Técnica Canónica**:
  1. **Prioridad 1**: *Data Analyst* (Power BI, DAX, SQL, Excel, Reporting, Métricas).
  2. **Prioridad 2**: *Analista Comercial / RevOps* (Pricing, Sales Ops, Facturación, Inventario, KPI Comerciales).
  3. **Prioridad 3**: *BI Specialist* (Microsoft Fabric, Tabular, Modelos en Estrella Kimball, DAX iterativo, Power Query M).
  4. **Prioridad 4**: *Ingeniero de Datos* (ETL, Pipelines, Snowflake, Databricks, Azure).
  5. **Prioridad 5**: *Científico de Datos* (Python, Pandas, Scikit-Learn, Modelos Predictivos, Machine Learning).
  6. **Prioridad 6**: *Administrador y Arquitecto de Bases de Datos (DBA)* (SQL Server, T-SQL, PostgreSQL, MySQL).
  7. **Prioridad 7**: *Especialista en IA & Prompt Engineering* (LLMs, RAG, Agentes Autónomos, Automatizaciones).
  8. **Prioridad 8 (Al fondo del listado)**: *Desarrollo de Software Afín* (C#, .NET, MAUI, Flutter, React, Next.js, Web APIs).

### 2. 📄 Paginación 10x Responsive y Sticky Header
- **Paginación Dinámica en Cliente**: 10 vacantes por página por defecto (con selector para 10, 20 o 50 vacantes).
- **Navegación Ergonómica**: Botones `Anterior`, `Siguiente`, números de página con elipsis inteligente (`...`) y desplazamiento suave (*smooth scroll*) al inicio del radar.
- **Menú Superior Fijo (`Sticky`)**: Barra de navegación anclada con efecto translúcido *blur* y acceso instantáneo al buscador y sincronización.

### 3. ⚡ Caché en `LocalStorage` con TTL de 45 Minutos y Botón Sincronizar
- **Cero Errores de Peticiones GET / CORS / Rate Limits**: Las vacantes verificadas se guardan en el `localStorage` del navegador (`JPV_RADAR_JOBS_V3`) con un tiempo de vida (TTL) de 45 minutos. Carga en <5 ms sin sobrecargar endpoints externos.
- **Botón `Sincronizar` en el Header**: Icono interactivo animado que permite forzar una recarga en vivo de las 6 APIs cuando se requiera.

### 4. 💱 Conversión Salarial Dual en Tiempo Real (USD / EUR ➔ DOP)
- Conexión con tasas de cambio oficiales del Banco Central de la República Dominicana y Banreservas:
  - `1 USD = RD$ 60.50 DOP`
  - `1 EUR = RD$ 63.80 DOP`
- Desglose salarial dual automático en todas las tarjetas y modales de empleo.

### 5. 🎙️ Narración por Voz Humana (Web Speech API TTS)
- Pronunciación fonética exacta de cifras monetarias en español dominicano ("cuatro mil ochocientos dólares estadounidenses equivalentes a aproximadamente doscientos noventa mil pesos dominicanos").

### 6. 🏛️ Footer Oficial Neo-Brutalista JPV Canónico
- Biografía técnica institucional del Ing. Juancito Peña Vizcaíno (15+ años de experiencia, posgrado, maestría, docente y creador de @JuancitoDevV).
- Badges de especialidad y stack de tecnologías con iconos Devicon.
- Enlaces oficiales a LinkedIn, YouTube, GitHub, Twitter/X y correo directo.

---

## 🧠 ARQUITECTURA DEL SISTEMA Y FUENTES DE DATOS

```
[6 APIs & Fuentes de Empleo Remoto]
(Remotive v2, Jobicy, RemoteOK, Arbeitnow, Himalayas, We Work Remotely)
         │
         ▼
[Radar Engine en Python 3.14] (`radar_engine/job_radar_engine.py`)
         ├─► Exclusión Estricta: Descarta puestos no técnicos y presenciales/híbridos
         ├─► Motor de Scoring IA: Ponderación contra Perfil JPV (Data, BI, SQL, AI)
         ├─► Jerarquía por Rangos: Data (1-3) ➔ Engineering (4-7) ➔ Dev (8)
         └─► Exportación JSON Normalizada (`data/remote_jobs.json`, `web/jobs_data.js`)
         │
         ▼
[Frontend Web Responsive & PWA] (`web/`)
         ├─► Caché LocalStorage con TTL de 45 min y Sincronización Manual
         ├─► Paginación 10x Responsive y Selector de Tamaño de Página
         ├─► Ticker Cambiario en Vivo y Conversión Automática a RD$ (DOP)
         ├─► Accesibilidad WCAG 2.2 AAA (Modo Claro & Modo Oscuro sin texto ilegible)
         └─► Presentación de Autoría y Footer Oficial JPV
```

---

## 🚀 INSTRUCCIONES DE EJECUCIÓN LOCAL

1. **Abrir la Aplicación Localmente**:
   - Doble clic en `ABRIR_APP_RADAR.bat`
   - O ejecutar:
     ```powershell
     cd "C:\Users\User\Desktop\CARPETA DE TRABAJO DE ANTIGRAVITY CLI-JPV\jpv_remote_jobs_app"
     python -m http.server 8080 --directory build\web
     ```
   - Abrir en el navegador: [http://localhost:8080](http://localhost:8080)

2. **Ejecutar el Motor de Ingesta Python Manualmente**:
   ```powershell
   python radar_engine/job_radar_engine.py
   ```

3. **Desplegar a GitHub Pages**:
   - Cualquier push a la rama `main` activa automáticamente el GitHub Action `.github/workflows/gh-pages.yml` que publica la carpeta `./web` en la rama `gh-pages`.
