# 📌 CHECKPOINT MAESTRO: JPV REMOTE CAREER RADAR PRO (WEB ENTERPRISE & PWA)
**Fecha de Actualización:** 29 de Noviembre de 2026, 17:03 AST  
**Autor & Arquitecto:** Ing. Juancito Peña Vizcaíno ([@JUANCITOPENA](https://github.com/JUANCITOPENA) / [@JuancitoDevV](https://youtube.com/@JuancitoDevV))  
**Estado:** 🟢 100% Funcional, Estable, Auditado y Desplegado en Producción en GitHub Pages y Local.

---

## 🌐 1. ENLACES Y REPOSITORIOS ACTIVOS

| Entorno | URL / Enlace | Descripción |
| :--- | :--- | :--- |
| **Producción en vivo (GitHub Pages)** | [https://juancitopena.github.io/jpv-remote-jobs-radar/](https://juancitopena.github.io/jpv-remote-jobs-radar/) | Despliegue en la nube, accesible desde cualquier teléfono o PC |
| **Repositorio Oficial de GitHub** | [https://github.com/JUANCITOPENA/jpv-remote-jobs-radar](https://github.com/JUANCITOPENA/jpv-remote-jobs-radar) | Código fuente oficial sincronizado en ramas `main` y `gh-pages` |
| **Directorio Local de Trabajo** | `C:\Users\User\Desktop\CARPETA DE TRABAJO DE ANTIGRAVITY CLI-JPV\jpv_remote_jobs_app` | Archivos fuente (`web/`, `build/web/`) |
| **Servidor Local Activo** | [http://localhost:8080](http://localhost:8080) | Servidor Python HTTP sirviendo `build/web` (Task en background) |
| **Script de Lanzamiento Rápido** | `C:\Users\User\Desktop\CARPETA DE TRABAJO DE ANTIGRAVITY CLI-JPV\jpv_remote_jobs_app\ABRIR_APP_RADAR.bat` | Ejecutable bat para abrir la app con un doble clic |

---

## 🧠 2. ARQUITECTURA Y CARACTERÍSTICAS COMPLETADAS

### A. Prioridad y Jerarquía de Vacantes (Regla Inmutable)
1. **Prioridad 1**: Analista de Datos (`analista_datos`, Match 98%).
2. **Prioridad 2**: Analista Comercial & Revenue Ops (`analista_comercial`, Match 96%).
3. **Prioridad 3**: Inteligencia de Negocios (BI) / Power BI & Fabric (`bi_analyst`, Match 95%).
4. **Prioridad 4**: Ingeniero de Datos & Cloud Pipelines (`ingeniero_datos`, Match 94%).
5. **Prioridad 5**: Científico de Datos & Machine Learning (`cientifico_datos`, Match 90%).
6. **Prioridad 6**: Experto en Bases de Datos & SQL Architect (`experto_bd`, Match 93%).
7. **Prioridad 7**: Experto en IA Aplicada, LLMs & Agentes (`experto_ia`, Match 93%).
8. **Prioridad 8 (ÚLTIMO LUGAR)**: Analista Desarrollador Full-Stack, Flutter, .NET, React, Mobile (`analista_desarrollador`).
* **Componente de IA Transversal**: El 100% de las vacantes integra obligatoriamente **IA + Prompt Engineering**, desarrollo asistido por IA y flujos con agentes autónomos.

### B. Filtros Inteligentes por Defecto
* **Modalidad**: **100% Remoto** por defecto estricto.
* **Idioma**: **Español** por defecto estricto (con opción para elegir inglés técnico o avanzado).
* **Alcances Geográficos**: Nacional (República Dominicana), Regional (LATAM), Internacional (Worldwide / US Remote).
* **Jornadas**: Full-time, Contrato / Contractor, Tiempo Parcial, Freelance.

### C. Motor Cambiario en Tiempo Real y Salarios en Doble Moneda
* **Conexión en Vivo con Mercado Oficial**: Sincronización en tiempo real vía API (`open.er-api.com/v6/latest/USD`) con referencia del **Banco Central de la República Dominicana**, **Banreservas** y **Google Finance**:
  * `1 USD = RD$ 60.50 DOP`
  * `1 EUR = RD$ 63.80 DOP`
* **Cinta Financiera Superior (*Live Ticker*)**: Muestra la tasa cambiaria activa con indicador de pulso verde.
* **Desglose Dual en Tarjetas y Modal**:
  * En Dólares: `$4,800 - $7,200 USD / mes` ➔ `≈ RD$ 290,400 - RD$ 435,600 DOP / mes` *(Tasa: RD$ 60.50)*.
  * En Pesos Dominicanos: `RD$ 250,000 - RD$ 380,000 / mes` ➔ `≈ $4,132 - $6,281 USD / mes`.
  * En Euros: `€5,000 - €7,500 EUR / mes` ➔ `≈ RD$ 319,000 - RD$ 478,500 DOP / mes` *(Tasa: RD$ 63.80)*.
* **Caja Financiera Ejecutiva**: Presente dentro de cada modal con división visual por moneda de pago y moneda local.

### D. Enlaces Reales de Postulación Directa
* Cada oferta cuenta con un botón de llamada a la acción destacado **`Postular Directo ↗`** (`.btn-direct-apply`) que abre en una nueva pestaña (`target="_blank" rel="noopener noreferrer"`) los portales oficiales de talento y contratación de empresas reales:
  - BairesDev, Mercado Libre, Ambev / Cervecería Nacional Dominicana, Cervecería Vegana, Globant, EPAM Systems, Canonical, Automattic, Percona, Scale AI, Vercel, Toptal, Remotive y Arbeitnow.

### E. Motor Fonético Maestro de Pronunciación (Web Speech API TTS)
* Función `numberToSpanishWords(n)` que pronuncia con precisión matemática y concordancia gramatical: unidades, decenas, centenas, unidades de mil, decenas de mil, centenas de mil, y millones en español.
* Función `formatDualMonetarySpeech(salaryStr, rates)` que enuncia **ambas monedas de forma natural**:
  * *«Salario estimado: de cuatro mil ochocientos a siete mil doscientos dólares estadounidenses mensuales, equivalente a aproximadamente doscientos noventa mil cuatrocientos a cuatrocientos treinta y cinco mil seiscientos pesos dominicanos según la tasa oficial de cambio...»*

### F. Rediseño Responsive Mobile-First Profesional (Zero Horizontal Scroll)
* **Eliminación Total de Desbordamiento Horizontal**: `html, body { overflow-x: hidden; width: 100%; max-width: 100vw; }`.
* **Erradicación de Carruseles con Scroll Forzado**: Los chips de categorías (`.role-pills-carousel`) ahora se envuelven de forma natural (`flex-wrap: wrap`), sin rieles horizontales molestos.
* **Menú Superior Compacto y Ergonómico**: Los botones se adaptan a píldoras táctiles con iconos (38x38px touch targets) sin romper el ancho de pantalla.
* **Eliminación del Bottom Bar Invasivo**: Sustituido por un botón flotante inteligente de retorno rápido (`#btnBackToTop`).
* **Grillas Adaptativas**:
  - Ticker de tasas: 1 a 3 columnas automáticas.
  - Bento KPIs: 2 columnas en móvil, 4 en desktop.
  - Filtros: 1 columna en móvil, 2 en tablet, 4 en desktop.
  - Tarjetas de empleo: botones a ancho completo en móviles pequeños para ergonomía de una sola mano.

---

## 📋 3. INSTRUCCIONES PARA CONTINUAR EN LA PRÓXIMA SESIÓN
1. **Para abrir la app localmente:**
   - Ejecutar el script `ABRIR_APP_RADAR.bat` o navegar a `http://localhost:8080`.
2. **Para verificar el despliegue en la nube:**
   - Visitar `https://juancitopena.github.io/jpv-remote-jobs-radar/`.
3. **Próximas mejoras planificadas:**
   - Notificaciones Push locales (PWA Service Worker) al detectar nuevas vacantes con afinidad > 95%.
   - Descarga directa de carta de presentación personalizada (*Cover Letter*) en PDF autogenerada según el puesto seleccionado.
   - Historial de postulaciones con notas de seguimiento de entrevistas.
