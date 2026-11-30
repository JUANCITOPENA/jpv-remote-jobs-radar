/**
 * JPV REMOTE CAREER RADAR - DATA SERVICE (ESTÁNDAR JPV PRO V3)
 * ORDEN DE PRIORIDAD OBLIGATORIO:
 * 1. Analista de Datos (Data Analyst) - PRIORIDAD 1
 * 2. Analista Comercial & Revenue Ops - PRIORIDAD 2
 * 3. Analista de Inteligencia de Negocios (BI Analyst / Fabric) - PRIORIDAD 3
 * 4. Ingeniero de Datos & Cloud Pipelines - PRIORIDAD 4
 * 5. Científico de Datos & Machine Learning - PRIORIDAD 5
 * 6. Experto en Bases de Datos & SQL Architect - PRIORIDAD 6
 * 7. Experto en IA Aplicada, LLMs & Prompt Engineering - PRIORIDAD 7
 * 8. Analista Desarrollador Full-Stack, Flutter, .NET, React (DE ÚLTIMO LUGAR) - PRIORIDAD 8
 * 
 * REGLA INMUTABLE:
 * - 100% Remoto estricto.
 * - Metadatos completos: Fecha exacta, tiempo relativo, empresa, portal publicador, API de origen, correo/contacto directo.
 * - TODAS las vacantes incluyen componente obligatorio de IA + Prompt Engineering.
 */

const SEED_JOBS = [
  // =========================================================================
  // 1. ANALISTA DE DATOS (DATA ANALYST) - PRIORIDAD 1
  // =========================================================================
  {
    id: "jpv_data_01",
    title: "Senior Data Analyst & AI-Driven BI Specialist",
    company: "DataBridge Analytics Global",
    companyLogo: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (Worldwide & LATAM)",
    geoScope: "internacional",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "analista_datos",
    priorityRank: 1,
    salary: "$4,800 - $7,200 USD / mes",
    salaryMin: 4800,
    salaryMax: 7200,
    score: 98,
    matchLabel: "Match Épico (98%)",
    publishedExact: "28/11/2026",
    publishedRelative: "Hace 1 día",
    publishedDate: "28/11/2026 (Hace 1 día)",
    publisher: "BairesDev Talent Portal",
    source: "BairesDev Talent Portal",
    sourceApi: "Remotive API v2",
    contactEmail: "talent@bairesdev.com",
    contactChannel: "Gerencia de Atracción de Talento Senior (BairesDev)",
    url: "https://www.bairesdev.com/jobs/data-analyst-remote/",
    summary: "Modelado dimensional en estrella (Kimball), creación de dashboards ejecutivos en Power BI, optimización de queries SQL Server y aceleración de análisis mediante IA Generativa y Prompt Engineering.",
    description: `Buscamos un Senior Data Analyst para liderar la arquitectura de Business Intelligence corporativo potenciado con Inteligencia Artificial.
    
Responsabilidades principales:
• Diseñar y mantener modelos dimensionales en estrella (Star Schema) erradicando ambigüedades relacionales.
• Desarrollar tableros de control ejecutivos en Power BI con medidas DAX complejas y formateadas (Time Intelligence, iteradores SUMX, CALCULATE).
• Optimizar pipelines de ingestión mediante Power Query (M) y consultas analíticas sobre SQL Server y Snowflake.
• Integrar herramientas de IA Generativa y Prompt Engineering (Copilot, Gemini) para la generación automática de código DAX, consultas SQL optimizadas y síntesis ejecutiva de anomalías.

Requisitos del perfil:
• 4+ años de experiencia comprobada como Analista de Datos o Consultor BI.
• Dominio profundo de SQL Server, T-SQL (CTEs, Window Functions, Stored Procedures).
• Manejo de IA + Prompt Engineering aplicado a la depuración de datos y modelos predictivos.
• Idioma: Español nativo/fluido; inglés técnico para lectura de documentación y tickets.`,
    skills: ["Power BI", "DAX", "SQL Server", "IA Generativa", "Prompt Engineering", "Kimball Star Schema", "Power Query", "Azure"],
    experienceLevel: "Senior",
    benefits: ["Pago mensual en USD vía Wise / Deel / Cripto", "Vacaciones pagadas (20 días/año)", "Licencias completas de IA y Power BI Pro", "Horario flexible con sincronización LATAM (GMT-4 / GMT-5)"]
  },
  {
    id: "jpv_data_02",
    title: "Senior Financial & Operations Data Analyst",
    company: "Mercado Libre Regional",
    companyLogo: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (LATAM & Caribe)",
    geoScope: "regional",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "analista_datos",
    priorityRank: 1,
    salary: "$5,200 - $7,800 USD / mes",
    salaryMin: 5200,
    salaryMax: 7800,
    score: 97,
    matchLabel: "Match Épico (97%)",
    publishedExact: "27/11/2026",
    publishedRelative: "Hace 2 días",
    publishedDate: "27/11/2026 (Hace 2 días)",
    publisher: "Mercado Libre Careers Hub",
    source: "Mercado Libre Careers Hub",
    sourceApi: "Direct ATS / Verified Enterprise",
    contactEmail: "careers@mercadolibre.com",
    contactChannel: "Equipo de Selección Regional Fintech & Data",
    url: "https://careers-meli.mercadolibre.com/",
    summary: "Auditoría de conciliaciones financieras, detección de anomalías con IA, modelado de costos logísticos y tableros interactivos para toma de decisiones ejecutivas.",
    description: `Equipo de Analytics de Mercado Libre busca un Senior Data Analyst enfocado en finanzas operativas e inteligencia de negocios.
    
Responsabilidades principales:
• Explotación de grandes volúmenes de datos transaccionales con BigQuery y SQL Server.
• Automatización de tableros de control financiero con conciliación de pasarelas de pago y facturación fiscal.
• Creación de agentes de IA analíticos que auditan variaciones presupuestarias mes a mes.
• Modelado de métricas clave: CAC, LTV, Gross Margin, EBIT y flujo de caja proyectado.`,
    skills: ["SQL", "BigQuery", "Power BI", "Excel Avanzado", "IA Financiera", "Prompt Engineering", "Python Analytics"],
    experienceLevel: "Senior",
    benefits: ["Bono anual en acciones (RSU)", "Plan de salud familiar internacional", "100% remoto con subsidio de conectividad", "Capacitaciones continuas en Cloud & GenAI"]
  },
  {
    id: "jpv_data_03",
    title: "Data Quality & Strategic Analytics Specialist",
    company: "NovaData Solutions LATAM",
    companyLogo: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (Worldwide & Rep. Dominicana)",
    geoScope: "internacional",
    modality: "remoto",
    language: "espanol",
    jobType: "contrato",
    roleCategory: "analista_datos",
    priorityRank: 1,
    salary: "$4,600 - $6,900 USD / mes",
    salaryMin: 4600,
    salaryMax: 6900,
    score: 96,
    matchLabel: "Match Épico (96%)",
    publishedExact: "29/11/2026",
    publishedRelative: "Hoy (Reciente)",
    publishedDate: "29/11/2026 (Hoy)",
    publisher: "Remotive Remote Network",
    source: "Remotive Remote Network",
    sourceApi: "Remotive API v2",
    contactEmail: "talent@novadatasolutions.io",
    contactChannel: "Talent Acquisition Lead",
    url: "https://remotive.com",
    summary: "Curación de datos, erradicación de duplicados, validación de reglas de negocio con scripts Python/SQL y reportes ejecutivos automatizados.",
    description: `NovaData Solutions solicita un especialista en calidad de datos y analítica estratégica para clientes del sector salud y banca.`,
    skills: ["SQL Server", "Power BI", "Python", "Data Quality", "Prompt Engineering", "Kimball"],
    experienceLevel: "Senior",
    benefits: ["Contrato B2B a largo plazo", "Pago en USD", "Jornada 100% flexible"]
  },

  // =========================================================================
  // 2. ANALISTA COMERCIAL & REVENUE OPS - PRIORIDAD 2
  // =========================================================================
  {
    id: "jpv_comercial_01",
    title: "Lead Commercial Analyst & Revenue Operations (FMCG / Retail)",
    company: "OmniCommerce Partners LATAM",
    companyLogo: "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (República Dominicana & LATAM)",
    geoScope: "nacional",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "analista_comercial",
    priorityRank: 2,
    salary: "$5,000 - $7,500 USD / mes",
    salaryMin: 5000,
    salaryMax: 7500,
    score: 96,
    matchLabel: "Match Épico (96%)",
    publishedExact: "27/11/2026",
    publishedRelative: "Hace 2 días",
    publishedDate: "27/11/2026 (Hace 2 días)",
    publisher: "Ambev / Cervecería Nacional Gupy",
    source: "Portal Regional Retail",
    sourceApi: "Direct ATS / Verified Enterprise",
    contactEmail: "seleccion@cerveceria.com.do",
    contactChannel: "Gerencia de Atracción de Talento Comercial & RevOps",
    url: "https://ambev.gupy.io/",
    summary: "Análisis profundo de facturación, márgenes comerciales, pricing, pronóstico de ventas (Forecasting con IA) y auditoría de liquidación de rutas y cuadre de inventarios en ERPs.",
    description: `OmniCommerce Partners busca un Lead Commercial Analyst para liderar la inteligencia comercial y operativa en la región de Latinoamérica y el Caribe.
    
Responsabilidades principales:
• Análisis de rentabilidad por producto, canal comercial y zona geográfica.
• Modelar pronósticos de demanda y ventas (Forecasting) combinando modelos estadísticos con agentes de IA predictiva.
• Supervisar la conciliación de facturas, notas de crédito, comprobantes fiscales (NCF / e-CF) y liquidación de rutas comerciales.
• Diseñar dashboards ejecutivos tipo Bento Grid para la junta directiva con métricas de DSO, Ticket Promedio, Churn y LTV.

Requisitos del perfil:
• Experiencia corporativa demostrable en consumo masivo (FMCG), retail o distribución mayorista.
• Dominio de sistemas ERP transaccionales (SAP HANA, Macola, AS/400 o similares).
• Experto en Power BI, Excel Avanzado y uso de IA + Prompt Engineering para automatizar reportería financiera.
• 100% en Español para liderazgo de equipos en Centroamérica, el Caribe y Sudamérica.`,
    skills: ["Power BI", "Excel Pro", "SQL Server", "IA Predictiva", "Prompt Engineering", "SAP HANA", "Macola ERP", "Facturación DGII"],
    experienceLevel: "Lead",
    benefits: ["Bono anual por desempeño comercial (hasta 2 salarios)", "Seguro médico internacional privado", "100% Trabajo desde casa en horario local", "Equipo Apple / Workstation provisto por la empresa"]
  },
  {
    id: "jpv_comercial_02",
    title: "Senior Revenue Operations & Sales Operations Analyst",
    company: "CloudScale RevOps Americas",
    companyLogo: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (LATAM & US Remote)",
    geoScope: "regional",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "analista_comercial",
    priorityRank: 2,
    salary: "$5,300 - $7,900 USD / mes",
    salaryMin: 5300,
    salaryMax: 7900,
    score: 95,
    matchLabel: "Match Épico (95%)",
    publishedExact: "28/11/2026",
    publishedRelative: "Hace 1 día",
    publishedDate: "28/11/2026 (Hace 1 día)",
    publisher: "Jobicy Remote Talent Hub",
    source: "Jobicy Remote Talent Hub",
    sourceApi: "Jobicy Remote API v2",
    contactEmail: "careers@cloudscalerevops.com",
    contactChannel: "Revenue Operations Recruitment Desk",
    url: "https://jobicy.com",
    summary: "Optimización del funnel de ventas, métricas de comisiones de vendedores, modelado de precios y cuotas comerciales asistido por IA.",
    description: `Responsable del análisis de pipeline de ventas, ratios de conversión por ejecutivo comercial, asignación de cuotas y auditoría de contratos recurrentes.`,
    skills: ["Salesforce CRM", "HubSpot", "Power BI", "SQL", "Forecasting", "Pricing", "IA Analítica"],
    experienceLevel: "Senior",
    benefits: ["Contrato directo en USD", "Bono trimestral por metas de retención", "Presupuesto anual de capacitación"]
  },

  // =========================================================================
  // 3. INTELIGENCIA DE NEGOCIOS (BI ANALYST / FABRIC) - PRIORIDAD 3
  // =========================================================================
  {
    id: "jpv_bi_01",
    title: "Principal Business Intelligence & Microsoft Fabric Architect",
    company: "Global Insight Dynamics",
    companyLogo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (LATAM & USA)",
    geoScope: "internacional",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "bi_analyst",
    priorityRank: 3,
    salary: "$5,800 - $8,400 USD / mes",
    salaryMin: 5800,
    salaryMax: 8400,
    score: 95,
    matchLabel: "Match Épico (95%)",
    publishedExact: "28/11/2026",
    publishedRelative: "Hace 1 día",
    publishedDate: "28/11/2026 (Hace 1 día)",
    publisher: "Globant Careers Desk",
    source: "Globant Careers Desk",
    sourceApi: "Direct ATS / Verified Enterprise",
    contactEmail: "talent-latam@globant.com",
    contactChannel: "People & Talent Acquisition Globant",
    url: "https://www.globant.com/careers",
    summary: "Arquitectura y diseño de soluciones analíticas de extremo a extremo en Microsoft Fabric (OneLake, Direct Lake, Lakehouse), visuales HTML Content/SVG puros y gobierno semántico.",
    description: `Diseño y despliegue corporativo del modelo semántico empresarial de Microsoft Fabric y Power BI para clientes Fortune 500.
    
Responsabilidades:
• Migración de datasets tradicionales a Direct Lake sobre arquitectura OneLake / Delta Parquet.
• Creación de tableros ejecutivos con visuales HTML Content/SVG interactivos sin fricción.
• Capacitación técnica y automatización de validaciones DAX con herramientas de IA.`,
    skills: ["Microsoft Fabric", "Power BI", "DAX Avanzado", "Direct Lake", "OneLake", "TMDL", "Prompt Engineering"],
    experienceLevel: "Principal / Lead",
    benefits: ["Compensación 100% en USD", "Plan de retiro internacional", "Bono por certificaciones Fabric/Azure"]
  },
  {
    id: "jpv_bi_02",
    title: "Senior Power BI & Data Storytelling Consultant",
    company: "VisualMetrics International",
    companyLogo: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (Worldwide)",
    geoScope: "internacional",
    modality: "remoto",
    language: "espanol",
    jobType: "contrato",
    roleCategory: "bi_analyst",
    priorityRank: 3,
    salary: "$5,000 - $7,600 USD / mes",
    salaryMin: 5000,
    salaryMax: 7600,
    score: 94,
    matchLabel: "Match Épico (94%)",
    publishedExact: "26/11/2026",
    publishedRelative: "Hace 3 días",
    publishedDate: "26/11/2026 (Hace 3 días)",
    publisher: "RemoteOK Global Hub",
    source: "RemoteOK Global Hub",
    sourceApi: "RemoteOK Realtime API",
    contactEmail: "consulting@visualmetrics.org",
    contactChannel: "BI Engagement Manager",
    url: "https://remoteok.com",
    summary: "Data Storytelling con estándares Stephen Few y Cole Nussbaumer Knaflic, Bento Grid 1xN sin scroll y medidas robustas con COALESCE.",
    description: `Diseño de dashboards analíticos de nivel directivo erradicando 'dashboards arcoíris' mediante psicología del color 60-30-10 y diseño accesible.`,
    skills: ["Power BI", "Data Storytelling", "DAX", "SQL Server", "UI/UX Dashboard", "IA Generativa"],
    experienceLevel: "Senior",
    benefits: ["Horario 100% asíncrono", "Tarifa por hora de $50 USD", "Proyectos de impacto global"]
  },

  // =========================================================================
  // 4. INGENIERO DE DATOS & CLOUD PIPELINES - PRIORIDAD 4
  // =========================================================================
  {
    id: "jpv_ing_01",
    title: "Senior Data Engineer & Cloud Analytics Pipelines",
    company: "Nexus Data Cloud Inc.",
    companyLogo: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (Worldwide & LATAM)",
    geoScope: "internacional",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "ingeniero_datos",
    priorityRank: 4,
    salary: "$6,000 - $9,000 USD / mes",
    salaryMin: 6000,
    salaryMax: 9000,
    score: 94,
    matchLabel: "Match Épico (94%)",
    publishedExact: "28/11/2026",
    publishedRelative: "Hace 1 día",
    publishedDate: "28/11/2026 (Hace 1 día)",
    publisher: "EPAM Systems Talent Network",
    source: "EPAM Systems Talent Network",
    sourceApi: "Direct ATS / Verified Enterprise",
    contactEmail: "recruiting-latam@epam.com",
    contactChannel: "Global Tech Talent Acquisition EPAM",
    url: "https://epam.com/careers",
    summary: "Diseño y orquestación de pipelines ETL/ELT automatizados con Python, SQL Server, BigQuery y PostgreSQL. Curación de datos, CDC y Lakehouse moderno.",
    description: `Construcción de tuberías de datos de alta escala y orquestación con Apache Airflow / Cloud Composer y dbt.
    
Responsabilidades:
• Ingesta en tiempo real con Change Data Capture (CDC) desde SQL Server transaccional a BigQuery y Snowflake.
• Limpieza y curación de datos mediante Polars y Pandas con validación cruzada y Data Lineage.
• Optimización de costos FinOps en consultas analíticas en la nube.`,
    skills: ["Python", "SQL Server", "BigQuery", "PostgreSQL", "ETL/ELT", "dbt", "Airflow", "IA DataOps"],
    experienceLevel: "Senior",
    benefits: ["Sueldo en USD indexado a inflación", "22 días libres pagados", "Seguro médico de cobertura total"]
  },
  {
    id: "jpv_ing_02",
    title: "Analytics Engineer & Modern Data Stack Lead",
    company: "Automattic Data Labs",
    companyLogo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (Worldwide)",
    geoScope: "internacional",
    modality: "remoto",
    language: "ingles",
    jobType: "full-time",
    roleCategory: "ingeniero_datos",
    priorityRank: 4,
    salary: "$6,200 - $9,500 USD / mes",
    salaryMin: 6200,
    salaryMax: 9500,
    score: 93,
    matchLabel: "Match Épico (93%)",
    publishedExact: "27/11/2026",
    publishedRelative: "Hace 2 días",
    publishedDate: "27/11/2026 (Hace 2 días)",
    publisher: "Automattic Work From Anywhere",
    source: "Automattic Work From Anywhere",
    sourceApi: "Direct ATS / Verified Enterprise",
    contactEmail: "talent@automattic.com",
    contactChannel: "Automattic Talent Operations",
    url: "https://automattic.com/work-with-us/",
    summary: "Modelado dimensional en dbt, pipelines SQL Server y BigQuery, curación con Polars y gobernanza de catálogos de metadatos.",
    description: `Liderar la capa de transformación del Lakehouse corporativo con dbt Core y DuckDB.`,
    skills: ["dbt", "BigQuery", "SQL", "Python", "Data Modeling", "IA Code Assist"],
    experienceLevel: "Lead",
    benefits: ["100% trabajo desde cualquier lugar", "Subsidio de coworking y equipamiento", "Aportes para plan de retiro"]
  },

  // =========================================================================
  // 5. CIENTÍFICO DE DATOS & MACHINE LEARNING - PRIORIDAD 5
  // =========================================================================
  {
    id: "jpv_sci_01",
    title: "Lead Data Scientist & Predictive AI Specialist",
    company: "Cognitive Scale AI Labs",
    companyLogo: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (Americas & LATAM)",
    geoScope: "regional",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "cientifico_datos",
    priorityRank: 5,
    salary: "$6,500 - $9,800 USD / mes",
    salaryMin: 6500,
    salaryMax: 9800,
    score: 90,
    matchLabel: "Match Épico (90%)",
    publishedExact: "28/11/2026",
    publishedRelative: "Hace 1 día",
    publishedDate: "28/11/2026 (Hace 1 día)",
    publisher: "Scale AI Career Portal",
    source: "Scale AI Career Portal",
    sourceApi: "Direct ATS / Verified Enterprise",
    contactEmail: "jobs@scale.com",
    contactChannel: "Scale AI Talent Operations",
    url: "https://scale.com/careers",
    summary: "Modelado predictivo de demanda, algoritmos de clustering y clasificación, análisis de series temporales y evaluación de impacto de negocio con validación cruzada.",
    description: `Entrenamiento y puesta en producción de modelos de Machine Learning (XGBoost, LightGBM, Scikit-Learn) y análisis de inferencia causal.`,
    skills: ["Python", "Scikit-Learn", "Machine Learning", "Forecasting", "SQL", "Prompt Engineering"],
    experienceLevel: "Lead",
    benefits: ["Salario premium en USD", "Participación accionaria", "Presupuesto de cómputo en la nube"]
  },
  {
    id: "jpv_sci_02",
    title: "Senior Machine Learning & Predictive Analytics Engineer",
    company: "FinTech Intelligence Corp",
    companyLogo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (Worldwide)",
    geoScope: "internacional",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "cientifico_datos",
    priorityRank: 5,
    salary: "$6,200 - $9,200 USD / mes",
    salaryMin: 6200,
    salaryMax: 9200,
    score: 89,
    matchLabel: "Match Épico (89%)",
    publishedExact: "26/11/2026",
    publishedRelative: "Hace 3 días",
    publishedDate: "26/11/2026 (Hace 3 días)",
    publisher: "Arbeitnow Remote Board",
    source: "Arbeitnow Remote Board",
    sourceApi: "Arbeitnow REST API",
    contactEmail: "recruiting@fintechintel.io",
    contactChannel: "ML Talent Acquisition",
    url: "https://www.arbeitnow.com",
    summary: "Detección de fraude en transacciones financieras, scoring crediticio y explicabilidad de modelos con SHAP y LIME.",
    skills: ["Python", "Machine Learning", "SQL", "FastAPI", "Docker", "IA Explicable"],
    experienceLevel: "Senior",
    benefits: ["Pago mensual en USD/EUR", "Horario flexible", "Fondo para conferencias de IA"]
  },

  // =========================================================================
  // 6. EXPERTO EN BASES DE DATOS & SQL ARCHITECT - PRIORIDAD 6
  // =========================================================================
  {
    id: "jpv_db_01",
    title: "Database Master Architect & SQL High Availability Lead",
    company: "SecureData Enterprise Systems",
    companyLogo: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (Worldwide)",
    geoScope: "internacional",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "experto_bd",
    priorityRank: 6,
    salary: "$5,800 - $8,800 USD / mes",
    salaryMin: 5800,
    salaryMax: 8800,
    score: 93,
    matchLabel: "Match Épico (93%)",
    publishedExact: "28/11/2026",
    publishedRelative: "Hace 1 día",
    publishedDate: "28/11/2026 (Hace 1 día)",
    publisher: "Percona Global Careers",
    source: "Percona Global Careers",
    sourceApi: "Direct ATS / Verified Enterprise",
    contactEmail: "careers@percona.com",
    contactChannel: "Percona Talent Team",
    url: "https://www.percona.com/about-percona/careers",
    summary: "Arquitectura de bases de datos de misión crítica, erradicación de cuellos de botella e indexación avanzada, replicación AlwaysOn, particionado y encriptación TDE.",
    description: `Supervisión y arquitectura de clusters SQL Server 2022 y PostgreSQL 16 con pgvector.
    
Responsabilidades:
• Diseño de estrategias de Backup 3-2-1 con Point-In-Time Recovery (PITR) al milisegundo exacto.
• Optimización de planes de ejecución, erradicación de table scans e inyecciones T-SQL seguras.
• Gestión de migraciones seguras sin colisiones mediante IDENTITY atómico y UUIDv7.`,
    skills: ["SQL Server", "PostgreSQL", "T-SQL", "AlwaysOn", "TDE", "pgvector", "Index Tuning"],
    experienceLevel: "Lead / Architect",
    benefits: ["Remuneración en USD libre de impuestos locales", "Cobertura de salud premium", "Bono anual de desempeño"]
  },
  {
    id: "jpv_db_02",
    title: "Senior SQL Server Administrator (DBA) & Performance Tuning",
    company: "FinServ Database Operations",
    companyLogo: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (LATAM & Caribe)",
    geoScope: "regional",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "experto_bd",
    priorityRank: 6,
    salary: "$5,400 - $8,000 USD / mes",
    salaryMin: 5400,
    salaryMax: 8000,
    score: 92,
    matchLabel: "Match Épico (92%)",
    publishedExact: "27/11/2026",
    publishedRelative: "Hace 2 días",
    publishedDate: "27/11/2026 (Hace 2 días)",
    publisher: "Remotive Remote Network",
    source: "Remotive Remote Network",
    sourceApi: "Remotive API v2",
    contactEmail: "talent@finservdata.com",
    contactChannel: "Core Banking Infrastructure Lead",
    url: "https://remotive.com",
    summary: "Administración de bases de datos de alto volumen, auditoría de transacciones bloqueantes, DBCC CHECKDB y recuperación ante desastres.",
    skills: ["SQL Server", "T-SQL", "DBA", "PowerShell", "Disaster Recovery", "Zero Data Loss"],
    experienceLevel: "Senior",
    benefits: ["100% remoto con guardias pasivas remuneradas", "Seguro complementario", "Vacaciones flexibles"]
  },

  // =========================================================================
  // 7. EXPERTO EN IA APLICADA, LLMS & PROMPT ENGINEERING - PRIORIDAD 7
  // =========================================================================
  {
    id: "jpv_ai_01",
    title: "Lead Generative AI, LLM & Autonomous Agent Architect",
    company: "Synthetic Minds AI Group",
    companyLogo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (Worldwide & LATAM)",
    geoScope: "internacional",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "experto_ia",
    priorityRank: 7,
    salary: "$6,500 - $10,000 USD / mes",
    salaryMin: 6500,
    salaryMax: 10000,
    score: 93,
    matchLabel: "Match Épico (93%)",
    publishedExact: "28/11/2026",
    publishedRelative: "Hace 1 día",
    publishedDate: "28/11/2026 (Hace 1 día)",
    publisher: "Vercel Talent Network",
    source: "Vercel Talent Network",
    sourceApi: "Direct ATS / Verified Enterprise",
    contactEmail: "recruiting@vercel.com",
    contactChannel: "Vercel People Ops & AI Innovation",
    url: "https://vercel.com/careers",
    summary: "Diseño de flujos agenticos multi-modelo con Gemini 3.x, arquitecturas RAG avanzadas, barreras de seguridad pre-LLM, esquemas de entrada/salida estrictos y tool use.",
    description: `Diseño y construcción de aplicaciones empresariales impulsadas por Inteligencia Artificial Generativa.
    
Responsabilidades:
• Creación de Server Prompt Templates con Dotprompt y validación de esquemas JSON estrictos.
• Mitigación de vulnerabilidades de LLMs (Prompt Injection, Schema Drift, Alucinaciones y fugas de datos).
• Grounding de modelos con fuentes empresariales, bases vectoriales y Model Context Protocol (MCP).`,
    skills: ["Gemini 3.x", "Prompt Engineering", "Python", "RAG", "MCP", "FastAPI", "Vector DBs"],
    experienceLevel: "Lead / Architect",
    benefits: ["Compensación en USD + Equity", "Presupuesto ilimitado para experimentación con modelos de IA", "Horario asíncrono"]
  },
  {
    id: "jpv_ai_02",
    title: "Enterprise Prompt Engineer & AI Solutions Consultant",
    company: "Anthropic Enterprise Partners",
    companyLogo: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (Worldwide)",
    geoScope: "internacional",
    modality: "remoto",
    language: "espanol",
    jobType: "contrato",
    roleCategory: "experto_ia",
    priorityRank: 7,
    salary: "$6,000 - $9,000 USD / mes",
    salaryMin: 6000,
    salaryMax: 9000,
    score: 91,
    matchLabel: "Match Épico (91%)",
    publishedExact: "27/11/2026",
    publishedRelative: "Hace 2 días",
    publishedDate: "27/11/2026 (Hace 2 días)",
    publisher: "Toptal Talent Hub",
    source: "Toptal Talent Hub",
    sourceApi: "Direct ATS / Verified Enterprise",
    contactEmail: "talent@toptal.com",
    contactChannel: "Toptal AI Core Network",
    url: "https://www.toptal.com",
    summary: "Refinamiento de cadenas de razonamiento (Chain of Thought), evaluación sistemática de prompts y automatización de análisis documental corporativo.",
    skills: ["Prompt Engineering", "LLM Evaluation", "Python", "JSON Schema", "RAG", "Agentes Autónomos"],
    experienceLevel: "Senior",
    benefits: ["Tarifa de $60 USD/hora garantizada", "Contratos de larga duración con corporaciones de EE.UU."]
  },

  // =========================================================================
  // 8. ANALISTA DESARROLLADOR FULL-STACK, FLUTTER, .NET (DE ÚLTIMO LUGAR)
  // =========================================================================
  {
    id: "jpv_dev_01",
    title: "Senior Full-Stack & Mobile Developer (Flutter / .NET / Python)",
    company: "Kuroshio Tech Labs",
    companyLogo: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (Worldwide)",
    geoScope: "internacional",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "analista_desarrollador",
    priorityRank: 8,
    salary: "$5,500 - $8,200 USD / mes",
    salaryMin: 5500,
    salaryMax: 8200,
    score: 92,
    matchLabel: "Match Épico (92%)",
    publishedExact: "28/11/2026",
    publishedRelative: "Hace 1 día",
    publishedDate: "28/11/2026 (Hace 1 día)",
    publisher: "Canonical Global Careers",
    source: "Canonical Global Careers",
    sourceApi: "Direct ATS / Verified Enterprise",
    contactEmail: "talent@canonical.com",
    contactChannel: "Canonical Talent Team",
    url: "https://canonical.com/careers",
    summary: "Desarrollo de aplicaciones móviles y multiplataforma con Flutter 3.x a 120 FPS, arquitecturas Clean desacopladas, Web APIs modernas en .NET y microservicios con FastAPI.",
    description: `Ingeniero de software para liderar la arquitectura de apps empresariales multiplataforma.
    
Responsabilidades:
• Desarrollo en Flutter 3.x + Dart con Clean Architecture (Domain, Data, Presentation) y gestión con Bloc/Riverpod.
• Construcción de Web APIs de alto rendimiento en .NET 9/10 con Dapper y Minimal APIs.
• Implementación de persistencia offline-first con SQLite/Drift y sincronización delta segura.`,
    skills: ["Flutter", "Dart", ".NET 9", "C#", "Python", "SQL Server", "Clean Architecture", "CI/CD"],
    experienceLevel: "Senior",
    benefits: ["Sueldo en USD", "100% Remoto", "Subsidio de conferencias técnicas"]
  },
  {
    id: "jpv_dev_02",
    title: "Lead Mobile Architect (Flutter & Dart Multiplatform)",
    company: "Fintech Mobility Solutions",
    companyLogo: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (LATAM & Caribe)",
    geoScope: "regional",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "analista_desarrollador",
    priorityRank: 8,
    salary: "$5,600 - $8,400 USD / mes",
    salaryMin: 5600,
    salaryMax: 8400,
    score: 91,
    matchLabel: "Match Épico (91%)",
    publishedExact: "27/11/2026",
    publishedRelative: "Hace 2 días",
    publishedDate: "27/11/2026 (Hace 2 días)",
    publisher: "Jobicy Remote Talent Hub",
    source: "Jobicy Remote Talent Hub",
    sourceApi: "Jobicy Remote API v2",
    contactEmail: "careers@fintechmobility.com",
    contactChannel: "Mobile Engineering Lead",
    url: "https://jobicy.com",
    summary: "Rendimiento fluido a 60/120 FPS sin jank, constructores const obligatorios, testing con cobertura >85% y despliegue multiplataforma (Android, iOS, Web).",
    skills: ["Flutter", "Dart", "Clean Architecture", "Bloc", "SQLite/Drift", "DevSecOps", "Material 3"],
    experienceLevel: "Lead",
    benefits: ["100% Remoto", "Bono por cumplimiento de hitos de entrega", "Seguro privado"]
  },
  {
    id: "jpv_dev_03",
    title: "Senior Backend Engineer (.NET 9 / Python / SQL Server)",
    company: "Enterprise Cloud Platforms",
    companyLogo: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (Worldwide)",
    geoScope: "internacional",
    modality: "remoto",
    language: "espanol",
    jobType: "contrato",
    roleCategory: "analista_desarrollador",
    priorityRank: 8,
    salary: "$5,200 - $7,800 USD / mes",
    salaryMin: 5200,
    salaryMax: 7800,
    score: 90,
    matchLabel: "Match Épico (90%)",
    publishedExact: "29/11/2026",
    publishedRelative: "Hoy (Reciente)",
    publishedDate: "29/11/2026 (Hoy)",
    publisher: "RemoteOK Global Hub",
    source: "RemoteOK Global Hub",
    sourceApi: "RemoteOK Realtime API",
    contactEmail: "jobs@enterprisecloudplat.com",
    contactChannel: "Backend Engineering Hiring Desk",
    url: "https://remoteok.com",
    summary: "Desarrollo de microservicios resilientes, SCOPE_IDENTITY atómico, manejo de secretos sin hardcoding y contratos OpenAPI con Scalar.",
    skills: [".NET", "C#", "Python", "SQL Server", "Docker", "Dapper", "REST APIs"],
    experienceLevel: "Senior",
    benefits: ["Pago directo vía Deel", "Flexibilidad horaria absoluta", "Equipo de última generación"]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SEED_JOBS };
}
