/**
 * JPV REMOTE CAREER RADAR - DATA SERVICE (ESTÁNDAR JPV PRO)
 * ORDEN DE PRIORIDAD OBLIGATORIO:
 * 1. Analista de Datos (Data Analyst)
 * 2. Analista Comercial & Revenue Ops
 * 3. Analista de Inteligencia de Negocios (BI Analyst / Fabric)
 * 4. Ingeniero de Datos & Cloud Pipelines
 * 5. Científico de Datos & Machine Learning
 * 6. Experto en Bases de Datos & SQL Architect
 * 7. Experto en IA Aplicada al Trabajo
 * 8. Analista Desarrollador (Full Stack & Mobile - De último)
 * 
 * REGLA INMUTABLE: TODAS las vacantes incluyen componente obligatorio de
 * IA + Prompt Engineering + Agentes IA para analítica o desarrollo.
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
    publishedDate: "Hace 1 día",
    source: "Remotive LATAM",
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

  // =========================================================================
  // 2. ANALISTA COMERCIAL & REVENUE OPS - PRIORIDAD 2
  // =========================================================================
  {
    id: "jpv_comercial_02",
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
    publishedDate: "Hace 2 días",
    source: "Portal Regional Retail",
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
    id: "jpv_comercial_03",
    title: "Operations & Inventory Data Specialist (Supply Chain FMCG)",
    company: "Caribe FMCG Distribution Network",
    companyLogo: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (República Dominicana y Caribe)",
    geoScope: "nacional",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "analista_comercial",
    priorityRank: 2,
    salary: "RD$ 250,000 - RD$ 380,000 / mes",
    salaryMin: 4200,
    salaryMax: 6300,
    score: 94,
    matchLabel: "Alta Afinidad (94%)",
    publishedDate: "Hace 2 días",
    source: "Portal Directo RD / Caribe",
    url: "https://cerveceriavegana.com/contacto/",
    summary: "Supervisión analítica de cuadres de inventario en almacenes, despachos en rampa, liquidación diaria de rutas y auditoría de facturación comercial asistida por agentes IA.",
    description: `Red distribuidora líder en el Caribe busca Analista Especialista de Datos Operativos e Inventarios para monitorear la cadena de suministro.
    
Responsabilidades:
• Auditar diariamente el cuadre estricto de rampa: Carga = Entregado + Retornado + Averías (Discrepancia = 0).
• Reconciliar la facturación comercial contra los valores recaudados (efectivo, transferencias, créditos).
• Diseñar modelos de datos en Power BI para predecir puntos de reorden y rotación de productos clave mediante IA.
• Analizar geocercas GPS de fuerza de ventas y rutas de entrega para optimizar la eficiencia logística.

Requisitos:
• Experiencia previa en la industria de bebidas, alimentos, cervecerías o distribución mayorista.
• Conocimiento de facturación fiscal dominicana (NCF / e-CF Ley 32-23) y ERPs comerciales.
• Experto en SQL Server, Power BI, Excel y prompts especializados de auditoría con IA.
• Idioma: Español nativo (base en República Dominicana o Caribe).`,
    skills: ["Inventarios", "Facturación DGII", "Power BI", "SQL Server", "IA + Prompting", "Excel Pro", "Logística OTIF"],
    experienceLevel: "Senior",
    benefits: ["Sueldo competitivo pagado en Pesos Dominicanos o USD", "Flexibilidad de horario orientada a cumplimiento de cierres", "Descuentos corporativos en productos", "Plan de salud familiar de cobertura máxima"]
  },

  // =========================================================================
  // 3. BUSINESS INTELLIGENCE (BI ANALYST / FABRIC) - PRIORIDAD 3
  // =========================================================================
  {
    id: "jpv_bi_04",
    title: "BI Consultant & Microsoft Fabric Architect (Copilot & AI)",
    company: "We Are TIMS (Microsoft Cloud Solutions Partner)",
    companyLogo: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (América Latina)",
    geoScope: "latam",
    modality: "remoto",
    language: "espanol",
    jobType: "contrato",
    roleCategory: "bi_analyst",
    priorityRank: 3,
    salary: "$5,200 - $7,800 USD / mes",
    salaryMin: 5200,
    salaryMax: 7800,
    score: 95,
    matchLabel: "Match Épico (95%)",
    publishedDate: "Hace 3 días",
    source: "WeWorkRemotely",
    url: "https://www.globant.com/careers",
    summary: "Arquitectura analítica en Microsoft Fabric, dataflows, modelado semántico TMDL, integración de Copilot IA y administración de Power BI Service corporativo.",
    description: `Consultora tecnológica aliada de Microsoft busca Consultor de Business Intelligence y Arquitecto Fabric para proyectos empresariales en la nube.
    
Responsabilidades:
• Diseñar soluciones de extremo a extremo en Microsoft Fabric (OneLake, Lakehouse, Semantic Models).
• Implementar código TMDL modular y control de versiones de reportes PBIP en GitHub con asistencia de Copilot.
• Configurar seguridad a nivel de fila (Row-Level Security - RLS) y políticas de acceso corporativo.
• Integrar IA Generativa para la redacción automática de notas ejecutivas y resúmenes narrados de negocio.

Requisitos:
• Amplia trayectoria en Power BI Desktop, DAX Studio, Tabular Editor y análisis de rendimiento VertiPaq.
• Experiencia docente o de tutoría técnica demostrable (muy valorado perfil de instructor/catedrático).
• Manejo fluido de herramientas de IA + Prompt Engineering para automatizar flujos de BI.
• Comunicación en español; nivel de inglés técnico para tickets y especificaciones escritas.`,
    skills: ["Microsoft Fabric", "Power BI", "DAX", "TMDL", "Copilot IA", "Prompt Engineering", "SQL Server", "GitHub Actions"],
    experienceLevel: "Senior",
    benefits: ["Contrato internacional a largo plazo (USD)", "Acceso ilimitado a licencias y sandboxes Microsoft Fabric", "Viernes de jornada corta", "Certificaciones oficiales pagadas al 100%"]
  },

  {
    id: "jpv_bi_05",
    title: "Senior Power BI Developer & AI Reporting Specialist",
    company: "ALTEN América Latina & Global",
    companyLogo: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (LATAM)",
    geoScope: "latam",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "bi_analyst",
    priorityRank: 3,
    salary: "$4,200 - $6,000 USD / mes",
    salaryMin: 4200,
    salaryMax: 6000,
    score: 95,
    matchLabel: "Match Épico (95%)",
    publishedDate: "Hace 1 día",
    source: "Remotive LATAM",
    url: "https://www.epam.com/careers/job-listings",
    summary: "Desarrollo de tableros de analítica avanzada con Power BI, optimización de queries SQL sobre Snowflake y SQL Server, y enriquecimiento de KPIs con IA.",
    description: `ALTEN México y LATAM busca Desarrollador Power BI Senior para integrarse a proyectos analíticos de escala internacional.
    
Responsabilidades:
• Diseñar soluciones visuales intuitivas y limpias aplicando estándares de diseño ejecutivo y storytelling con datos.
• Programar medidas DAX escalares y tabulares con estricta observancia del contexto de filtro y fila.
• Utilizar Prompt Engineering para auditar fórmulas DAX y detectar dependencias circulares antes del despliegue.
• Colaborar con los clientes para definir la gobernanza de datos y el acceso por roles en Power BI Service.

Requisitos:
• 3+ años de experiencia intensiva con Power BI Desktop y Service.
• Manejo avanzado de SQL (Joins, agrupaciones, subconsultas).
• Habilidades de IA aplicada para acelerar la curación de métricas complejas.
• Idioma: Español 100%.`,
    skills: ["Power BI", "DAX", "SQL Server", "IA Generativa", "Power Query", "Data Modeling", "Storytelling"],
    experienceLevel: "Mid-Senior",
    benefits: ["Contrato estable en nómina remota", "Prestaciones superiores de ley", "Capacitaciones y certificaciones Microsoft gratuitas", "Bono de desempeño anual"]
  },

  // =========================================================================
  // 4. INGENIERO DE DATOS & CLOUD PIPELINES - PRIORIDAD 4
  // =========================================================================
  {
    id: "jpv_dataeng_06",
    title: "Senior Data Engineer / Cloud Analytics & AI Pipelines",
    company: "Nexus Data Cloud Inc.",
    companyLogo: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (Worldwide / Anywhere)",
    geoScope: "internacional",
    modality: "remoto",
    language: "ingles_tecnico",
    jobType: "full-time",
    roleCategory: "ingeniero_datos",
    priorityRank: 4,
    salary: "$6,000 - $9,000 USD / mes",
    salaryMin: 6000,
    salaryMax: 9000,
    score: 94,
    matchLabel: "Alta Afinidad (94%)",
    publishedDate: "Hace 2 días",
    source: "Remotive Worldwide",
    url: "https://canonical.com/careers/all",
    summary: "Diseño, automatización y monitoreo de pipelines ETL/ELT con Python, SQL Server, PostgreSQL y BigQuery. Curación y calidad de datos asistida por agentes IA.",
    description: `Nexus Data Cloud busca un Ingeniero de Datos Senior para orquestar la ingesta y transformación de datos en entornos distribuidos.
    
Key Responsibilities:
• Build resilient, automated batch and streaming ETL/ELT pipelines using Python, SQL, and cloud storage.
• Model relational and analytical databases with strict normalization and partitioning standards.
• Create automated data validation gates, schema drift monitoring, and AI anomaly detection.
• Integrate LLMs and vector indexing for natural language data retrieval.

Requirements:
• 5+ years of data engineering experience with strong proficiency in Python (Pandas, PySpark, Polars).
• Expert in SQL Server, PostgreSQL, index optimization, execution plans, and stored procedures.
• Proven skills in AI-assisted code generation (AI Pair Programming) and Prompt Engineering.
• English: Technical written communication (asynchronous collaboration via Slack and GitHub).`,
    skills: ["Python", "SQL Server", "PostgreSQL", "ETL/ELT", "AI Data Pipelines", "PySpark", "BigQuery", "Docker"],
    experienceLevel: "Senior",
    benefits: ["Competitive USD monthly salary ($6K-$9K)", "Remote-first culture with zero micromanagement", "Annual hardware stipend ($2,500 USD)", "Comprehensive wellness and training budget"]
  },

  {
    id: "jpv_dataeng_07",
    title: "Lead Data Architect & Warehouse Specialist (AI Ready)",
    company: "CloudScale Systems International",
    companyLogo: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (Worldwide)",
    geoScope: "internacional",
    modality: "remoto",
    language: "ingles_tecnico",
    jobType: "full-time",
    roleCategory: "ingeniero_datos",
    priorityRank: 4,
    salary: "$6,500 - $9,500 USD / mes",
    salaryMin: 6500,
    salaryMax: 9500,
    score: 91,
    matchLabel: "Alta Afinidad (91%)",
    publishedDate: "Hace 4 días",
    source: "HackerNews Hiring",
    url: "https://automattic.com/work-with-us/",
    summary: "Arquitectura corporativa de Data Warehouses, diseño de esquemas en estrella, gobernanza de datos y preparación de capas estructuradas para modelos de IA.",
    description: `CloudScale Systems busca un Arquitecto de Datos para liderar el diseño conceptual y físico de almacenes de datos analíticos.
    
Responsabilidades:
• Establecer las directrices de modelado dimensional Kimball para múltiples líneas de negocio.
• Definir estrategias de particionamiento, indexación y agregación para consultas sub-segundo.
• Coordinar la integración de orígenes legados (ERPs, transaccionales) hacia el Data Lakehouse corporativo.
• Asegurar que la infraestructura esté preparada para ingesta de embeddings e inteligencia artificial.

Requisitos:
• 6+ años en arquitectura de datos y modelado relacional y dimensional.
• Experto en SQL Server, PostgreSQL, BigQuery o Snowflake.
• Capacidad demostrada para liderar planes maestros de gobernanza con IA.
• Inglés técnico para documentación y especificaciones de arquitectura.`,
    skills: ["Data Architecture", "SQL Server", "Kimball Star Schema", "AI Ready Data", "BigQuery", "ETL", "PostgreSQL"],
    experienceLevel: "Lead",
    benefits: ["Compensación premium en USD", "Plan accionario (Stock Options)", "Horario flexible de trabajo por objetivos", "Presupuesto para setup de oficina en casa"]
  },

  // =========================================================================
  // 5. CIENTÍFICO DE DATOS & PREDICTIVE ANALYTICS - PRIORIDAD 5
  // =========================================================================
  {
    id: "jpv_datascientist_08",
    title: "Data Scientist & Predictive Analytics Specialist (ML + IA)",
    company: "BioAnalytics & Health Intelligence",
    companyLogo: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (LATAM & Norteamérica)",
    geoScope: "latam",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "cientifico_datos",
    priorityRank: 5,
    salary: "$5,400 - $7,800 USD / mes",
    salaryMin: 5400,
    salaryMax: 7800,
    score: 90,
    matchLabel: "Alta Afinidad (90%)",
    publishedDate: "Hace 3 días",
    source: "Arbeitnow",
    url: "https://mercadolibre.eightfold.ai/careers",
    summary: "Modelos predictivos de series temporales, clasificación y clustering con Python (Scikit-Learn, Statsmodels), análisis exploratorio (EDA) y orquestación con IA.",
    description: `Compañía bioanalítica internacional requiere Científico de Datos para transformar datos masivos en modelos predictivos y explicativos.
    
Responsabilidades:
• Realizar análisis exploratorio exhaustivo (EDA) con Python, Pandas, NumPy, Matplotlib y Seaborn.
• Entrenar, validar y comparar algoritmos de Machine Learning (XGBoost, Random Forest, K-Means).
• Integrar LLMs para la generación de reportes clínicos y analíticos explicables en lenguaje natural.
• Comunicar resultados estadísticos en dashboards interactivos con Streamlit y Power BI.

Requisitos:
• Formación en Ingeniería de Sistemas, Estadística o Ciencias Computacionales (valorable posgrado gerencial).
• Dominio de Python, SQL para extracción masiva y librerías de analítica de datos.
• Manejo de IA + Prompting para interpretación estadística y validación cruzada.
• Idioma: Español como idioma primario; inglés técnico funcional.`,
    skills: ["Python", "Scikit-Learn", "IA Generativa", "Pandas", "EDA", "Prompt Engineering", "SQL", "Power BI"],
    experienceLevel: "Senior",
    benefits: ["Contrato remoto internacional", "Acceso a clusters de computación GPU para entrenamiento", "Capacitaciones anuales en congresos de analítica", "Cobertura de seguro médico"]
  },

  // =========================================================================
  // 6. EXPERTO EN BASES DE DATOS & SQL ARCHITECT - PRIORIDAD 6
  // =========================================================================
  {
    id: "jpv_db_09",
    title: "Database Architect & SQL Performance Optimization Specialist",
    company: "Apex Enterprise Systems",
    companyLogo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (LATAM & España)",
    geoScope: "latam",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "experto_bd",
    priorityRank: 6,
    salary: "€5,000 - €7,500 / mes",
    salaryMin: 5300,
    salaryMax: 8000,
    score: 93,
    matchLabel: "Alta Afinidad (93%)",
    publishedDate: "Hace 4 días",
    source: "Arbeitnow Global",
    url: "https://www.percona.com/about-percona/careers",
    summary: "Arquitectura de bases de datos relacionales empresariales, afinamiento de queries T-SQL, estrategias de backup PITR y automatización de tuning asistido por IA.",
    description: `Apex Enterprise busca un Especialista en Bases de Datos y Rendimiento SQL para optimizar plataformas de alta concurrencia.
    
Responsabilidades:
• Diseñar y refactorizar esquemas relacionales complejos garantizando integridad referencial y atomicidad.
• Auditar planes de ejecución, resolver bloqueos (Deadlocks / Race conditions) e implementar índices óptimos.
• Diseñar políticas de backup y restauración point-in-time (PITR) para continuidad operativa.
• Implementar herramientas de IA para monitoreo predictivo de índices fragmentados y contención de hilos.

Requisitos:
• Dominio exhaustivo de SQL Server (2019/2022/LocalDB), PostgreSQL y MySQL.
• Experiencia migrando bases de datos tradicionales hacia almacenes analíticos.
• Integración de agentes IA para validación automática de scripts T-SQL pre-producción.
• Idioma: 100% Español para coordinación con clientes en España y América Latina.`,
    skills: ["SQL Server", "T-SQL", "PostgreSQL", "IA Tuning", "Índices & Optimización", "IDENTITY & UUIDv7", "Backups PITR"],
    experienceLevel: "Architect",
    benefits: ["100% Remoto con horarios flexibles", "Compensación en euros (€) con depósito directo", "Plan de retiro corporativo complementario", "Capacitaciones continuas"]
  },

  // =========================================================================
  // 7. EXPERTO EN IA APLICADA AL TRABAJO Y ANALÍTICA - PRIORIDAD 7
  // =========================================================================
  {
    id: "jpv_ai_10",
    title: "AI Applied Engineer & Data Solutions Developer (LLMs & Agents)",
    company: "Kuroshio Tech Labs (AI & Cloud Division)",
    companyLogo: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (Worldwide)",
    geoScope: "internacional",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "experto_ia",
    priorityRank: 7,
    salary: "$5,800 - $8,500 USD / mes",
    salaryMin: 5800,
    salaryMax: 8500,
    score: 93,
    matchLabel: "Alta Afinidad (93%)",
    publishedDate: "Hace 1 día",
    source: "Portal Tech Global",
    url: "https://scale.com/careers",
    summary: "Integración de modelos Gemini y LLMs en aplicaciones empresariales, microservicios FastAPI, RAG sobre bases de datos SQL y orquestación de agentes autónomos.",
    description: `Kuroshio Tech Labs expande su equipo de Inteligencia Artificial Aplicada para automatizar flujos corporativos de análisis de datos y desarrollo.
    
Responsabilidades:
• Desarrollar integraciones seguras con APIs de LLMs (Gemini 3.x, Claude, OpenAI) usando Dotprompt y Server Templates.
• Implementar barreras Pre-LLM con validación de esquemas JSON estrictos para erradicar Prompt Injection y alucinaciones.
• Construir microservicios backend con Python (FastAPI) y .NET para conectar bases de datos relacionales con agentes IA.
• Diseñar aplicaciones web y móviles interactivas para consulta conversacional sobre datos financieros y operativos.

Requisitos:
• Experiencia práctica integrando LLMs en soluciones reales de software y analítica.
• Manejo de Python, .NET/C#, SQL Server, REST APIs y arquitecturas por capas.
• Experto en Prompt Engineering sistemático, evaluación de alucinaciones y thinking budgets.
• Idioma: Español fluido e inglés técnico funcional.`,
    skills: ["Python", "Gemini 3.x", "Prompt Engineering", "FastAPI", "Agentes IA", ".NET 9", "SQL Server", "RAG"],
    experienceLevel: "Senior",
    benefits: ["Bolsa de tokens y créditos cloud ilimitados para I+D", "Remoto total desde cualquier país", "Revisiones salariales semestrales en USD", "Cultura ágil orientada a entregables de valor"]
  },

  // =========================================================================
  // 8. ANALISTA DESARROLLADOR FULLSTACK & MOBILE - DE ÚLTIMO (PRIORIDAD 8)
  // =========================================================================
  {
    id: "jpv_dev_11",
    title: "Full Stack & Mobile Software Developer (Flutter / .NET / AI Assisted)",
    company: "Vanguardia Digital Global",
    companyLogo: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (Worldwide & LATAM)",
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
    matchLabel: "Alta Afinidad (92%)",
    publishedDate: "Hace 2 días",
    source: "Remotive Tech",
    url: "https://www.toptal.com/careers",
    summary: "Desarrollo de aplicaciones móviles a 60/120 FPS con Flutter y Dart, APIs en ASP.NET Core (.NET 9) y aceleración de código mediante herramientas de IA (AI Pair Programming).",
    description: `Buscamos un Analista Desarrollador Fullstack y Móvil para construir soluciones corporativas multiplataforma (Web, Android, iOS, Windows).
    
Responsabilidades:
• Crear aplicaciones móviles fluidas con Flutter 3.x y Dart aplicando Clean Architecture (Domain, Data, Presentation).
• Implementar persistencia offline-first con SQLite/Drift/Isar y sincronización segura con servidores centrales.
• Desarrollar Web APIs modernas en C# / .NET 9 con Dapper, EF Core y documentación OpenAPI / Scalar.
• Usar IA + Prompt Engineering de forma nativa en el flujo de desarrollo (AI-Assisted Coding, generación de pruebas unitarias y refactorización).

Requisitos:
• Experiencia real en Flutter, Dart, C#, .NET y bases de datos relacionales (SQL Server / PostgreSQL).
• Manejo de control de versiones con Git, GitHub y flujos automatizados de CI/CD.
• Trabajo fluido con herramientas de IA generativa para aceleración de entregables.
• Idioma: Español nativo; inglés técnico para lectura y desarrollo.`,
    skills: ["Flutter", "Dart", "C#", ".NET 9", "IA Assisted Coding", "Prompt Engineering", "SQL Server", "Clean Architecture", "Git"],
    experienceLevel: "Senior",
    benefits: ["Sueldo en USD transferido quincenalmente", "Fondos para comprar hardware y licencias de desarrollo", "Días libres por cumpleaños y salud mental", "Ambiente de alto nivel de ingeniería"]
  },

  {
    id: "jpv_dev_12",
    title: "Fullstack React 19 & Next.js 15 Web Developer (AI Enhanced)",
    company: "Modern Cloud Studio",
    companyLogo: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (LATAM & EE.UU.)",
    geoScope: "latam",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "analista_desarrollador",
    priorityRank: 8,
    salary: "$5,200 - $7,500 USD / mes",
    salaryMin: 5200,
    salaryMax: 7500,
    score: 89,
    matchLabel: "Alta Afinidad (89%)",
    publishedDate: "Hace 3 días",
    source: "WeWorkRemotely",
    url: "https://vercel.com/careers",
    summary: "Desarrollo frontend moderno con React 19, Next.js 15, Tailwind CSS y componentes asistidos por modelos de IA generativa.",
    description: `Estudio de desarrollo digital busca Desarrollador Frontend Fullstack para plataformas de alto impacto visual y rendimiento.
    
Responsabilidades:
• Crear interfaces modernas y responsivas con React 19 (Server Components, Actions) y Next.js 15.
• Estilizar con Tailwind CSS v4 garantizando alto contraste y accesibilidad WCAG 2.2 AA.
• Integrar APIs de backend en C# (.NET) y Python con manejo eficiente de caché y revalidación.
• Implementar prompts de IA para pruebas visuales automatizadas y aceleración de prototipado.

Requisitos:
• Experiencia sólida con React, TypeScript/JavaScript, HTML5 semántico y CSS moderno.
• Manejo de Git, flujos de PRs y despliegues en Vercel o Cloudflare.
• Adopción activa de IA en el ciclo de vida de desarrollo de software.
• Comunicación en español e inglés técnico.`,
    skills: ["React", "Next.js", "JavaScript", "IA Coding", "Prompt Engineering", "Tailwind CSS", "Git", "REST APIs"],
    experienceLevel: "Mid-Senior",
    benefits: ["Contrato de prestación de servicios en USD", "Cero burocracia, cultura técnica y orientada a producto", "Soporte de equipo senior", "Días feriados flexibles"]
  }
];

// Exportación universal
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SEED_JOBS };
}
