/**
 * JPV REMOTE CAREER RADAR - DATA SERVICE & MULTI-API AGGREGATOR
 * Base de datos curada de ofertas 100% remotas para los 8 roles de especialidad:
 * 1. Analista de Datos
 * 2. Analista Comercial / Revenue Ops
 * 3. Analista de Business Intelligence (BI)
 * 4. Ingeniero de Datos / ETL
 * 5. Científico de Datos / ML
 * 6. Experto en Bases de Datos / SQL
 * 7. Experto en IA Aplicada al Trabajo
 * 8. Analista Desarrollador Fullstack & Móvil
 */

const SEED_JOBS = [
  {
    id: "jpv_01",
    title: "Senior Data Analyst & Business Intelligence Specialist",
    company: "DataBridge Analytics Global",
    companyLogo: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (Worldwide & LATAM)",
    geoScope: "internacional",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "analista_datos",
    salary: "$4,800 - $7,200 USD / mes",
    salaryMin: 4800,
    salaryMax: 7200,
    score: 98,
    matchLabel: "Match Épico (98%)",
    publishedDate: "Hace 1 día",
    source: "Remotive LATAM",
    url: "https://remotive.com/remote-jobs/data",
    summary: "Modelado dimensional en estrella (Kimball), creación de dashboards ejecutivos en Power BI con medidas DAX avanzadas y consultas analíticas sobre SQL Server y Snowflake.",
    description: `Buscamos un Senior Data Analyst con sólida experiencia en modelado de datos para liderar el ecosistema de Business Intelligence corporativo.
    
Responsabilidades principales:
• Diseñar y mantener modelos dimensionales en estrella (Star Schema) erradicando dependencias circulares y ambigüedades.
• Desarrollar tableros de control ejecutivos en Power BI con medidas DAX complejas (Time Intelligence, iteradores SUMX, CALCULATE).
• Optimizar pipelines de ingestión mediante Power Query (M) y bases de datos relacionales SQL Server.
• Traducir objetivos estratégicos de directores de operaciones y finanzas en KPIs y OKRs accionables.

Requisitos del perfil:
• 4+ años de experiencia comprobada como Analista de Datos o Consultor BI.
• Dominio profundo de SQL Server, T-SQL (CTEs, Window Functions, Stored Procedures).
• Experiencia en conciliación de métricas de ventas, inventarios y finanzas corporativas.
• Idioma: Español nativo/fluido; inglés técnico para lectura de documentación y tickets.`,
    skills: ["Power BI", "DAX", "SQL Server", "Power Query", "Kimball Star Schema", "Azure", "T-SQL"],
    experienceLevel: "Senior",
    benefits: ["Pago mensual en USD vía Wise / Deel / Cripto", "Vacaciones pagadas (20 días/año)", "Presupuesto para formación técnica y certificaciones", "Horario flexible con sincronización LATAM (GMT-4 / GMT-5)"]
  },
  {
    id: "jpv_02",
    title: "Lead Commercial Analyst & Revenue Operations (FMCG / Retail)",
    company: "OmniCommerce Partners LATAM",
    companyLogo: "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (República Dominicana & LATAM)",
    geoScope: "nacional",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "analista_comercial",
    salary: "$5,000 - $7,500 USD / mes",
    salaryMin: 5000,
    salaryMax: 7500,
    score: 96,
    matchLabel: "Match Épico (96%)",
    publishedDate: "Hace 2 días",
    source: "Portal Regional Retail",
    url: "https://remotive.com/remote-jobs/data",
    summary: "Análisis profundo de facturación, márgenes comerciales, pricing, pronóstico de ventas (Forecasting) y auditoría de liquidación de rutas y cuadre de inventarios en ERPs.",
    description: `OmniCommerce Partners busca un Lead Commercial Analyst para liderar la inteligencia comercial y operativa en la región de Latinoamérica y el Caribe.
    
Responsabilidades principales:
• Análisis de rentabilidad por producto, canal comercial y zona geográfica.
• Modelar pronósticos de demanda y ventas (Forecasting) para optimizar inventarios y prevenir roturas de stock.
• Supervisar la conciliación de facturas, notas de crédito, comprobantes fiscales (NCF / e-CF) y liquidación de rutas comerciales.
• Diseñar dashboards ejecutivos tipo Bento Grid para la junta directiva con métricas de DSO, Ticket Promedio, Churn y LTV.

Requisitos del perfil:
• Experiencia corporativa demostrable en consumo masivo (FMCG), retail o distribución mayorista.
• Dominio de sistemas ERP transaccionales (SAP HANA, Macola, AS/400 o similares).
• Experto en Power BI, Excel Avanzado (Power Pivot, XLOOKUP) y consultas SQL Server.
• 100% en Español para liderazgo de equipos en Centroamérica, el Caribe y Sudamérica.`,
    skills: ["Power BI", "Excel Pro", "SQL Server", "SAP HANA", "Macola ERP", "Pricing", "Sales Ops", "Facturación DGII"],
    experienceLevel: "Lead",
    benefits: ["Bono anual por desempeño comercial (hasta 2 salarios)", "Seguro médico internacional privado", "100% Trabajo desde casa en horario local", "Equipo Apple / Workstation provisto por la empresa"]
  },
  {
    id: "jpv_03",
    title: "BI Consultant & Microsoft Fabric Architect",
    company: "We Are TIMS (Microsoft Cloud Solutions Partner)",
    companyLogo: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (América Latina)",
    geoScope: "latam",
    modality: "remoto",
    language: "espanol",
    jobType: "contrato",
    roleCategory: "bi_analyst",
    salary: "$5,200 - $7,800 USD / mes",
    salaryMin: 5200,
    salaryMax: 7800,
    score: 95,
    matchLabel: "Match Épico (95%)",
    publishedDate: "Hace 3 días",
    source: "WeWorkRemotely",
    url: "https://weworkremotely.com/",
    summary: "Arquitectura analítica en Microsoft Fabric, dataflows, modelado semántico TMDL, administración de Power BI Service y gobernanza de datos empresariales.",
    description: `Consultora tecnológica aliada de Microsoft busca Consultor de Business Intelligence y Arquitecto Fabric para proyectos empresariales en la nube.
    
Responsabilidades:
• Diseñar soluciones de extremo a extremo en Microsoft Fabric (OneLake, Lakehouse, Semantic Models).
• Implementar código TMDL modular y control de versiones de reportes PBIP en GitHub.
• Configurar seguridad a nivel de fila (Row-Level Security - RLS) y políticas de acceso corporativo.
• Capacitar a usuarios clave y líderes analíticos en metodologías de autoservicio de datos.

Requisitos:
• Amplia trayectoria en Power BI Desktop, DAX Studio, Tabular Editor y análisis de rendimiento VertiPaq.
• Experiencia docente o de tutoría técnica demostrable (muy valorado perfil de instructor/catedrático).
• Sólidos conocimientos en SQL Server y pipelines de integración ETL.
• Comunicación en español; nivel de inglés técnico para tickets y especificaciones escritas.`,
    skills: ["Microsoft Fabric", "Power BI", "DAX", "TMDL", "SQL Server", "PBIP", "Azure Synapse", "GitHub Actions"],
    experienceLevel: "Senior",
    benefits: ["Contrato internacional a largo plazo (USD)", "Acceso ilimitado a licencias y sandboxes Microsoft Fabric", "Viernes de jornada corta", "Certificaciones oficiales pagadas al 100%"]
  },
  {
    id: "jpv_04",
    title: "Senior Data Engineer / Cloud Analytics Pipelines",
    company: "Nexus Data Cloud Inc.",
    companyLogo: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (Worldwide / Anywhere)",
    geoScope: "internacional",
    modality: "remoto",
    language: "ingles_tecnico",
    jobType: "full-time",
    roleCategory: "ingeniero_datos",
    salary: "$6,000 - $9,000 USD / mes",
    salaryMin: 6000,
    salaryMax: 9000,
    score: 94,
    matchLabel: "Alta Afinidad (94%)",
    publishedDate: "Hace 2 días",
    source: "Remotive Worldwide",
    url: "https://remotive.com/remote-jobs/data",
    summary: "Diseño, automatización y monitoreo de pipelines ETL/ELT con Python, SQL Server, PostgreSQL y BigQuery. Curación y calidad de datos para analítica avanzada.",
    description: `Nexus Data Cloud busca un Ingeniero de Datos Senior para orquestar la ingesta y transformación de datos en entornos distribuidos.
    
Key Responsibilities:
• Build resilient, automated batch and streaming ETL/ELT pipelines using Python, SQL, and cloud storage.
• Model relational and analytical databases with strict normalization and partitioning standards.
• Create automated data validation gates, schema drift monitoring, and anomaly detection.
• Collaborate with BI Analysts and Data Scientists to deliver high-quality curated data layers.

Requirements:
• 5+ years of data engineering experience with strong proficiency in Python (Pandas, PySpark, Polars).
• Expert in SQL Server, PostgreSQL, index optimization, execution plans, and stored procedures.
• Experience with Git, GitHub Actions, Docker, and CI/CD data workflows.
• English: Technical written communication (asynchronous collaboration via Slack and GitHub).`,
    skills: ["Python", "SQL Server", "PostgreSQL", "ETL/ELT", "PySpark", "BigQuery", "Docker", "Git"],
    experienceLevel: "Senior",
    benefits: ["Competitive USD monthly salary ($6K-$9K)", "Remote-first culture with zero micromanagement", "Annual hardware stipend ($2,500 USD)", "Comprehensive wellness and training budget"]
  },
  {
    id: "jpv_05",
    title: "Database Architect & SQL Performance Optimization Specialist",
    company: "Apex Enterprise Systems",
    companyLogo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (LATAM & España)",
    geoScope: "latam",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "experto_bd",
    salary: "$5,500 - $8,000 USD / mes",
    salaryMin: 5500,
    salaryMax: 8000,
    score: 93,
    matchLabel: "Alta Afinidad (93%)",
    publishedDate: "Hace 4 días",
    source: "Arbeitnow Global",
    url: "https://www.arbeitnow.com",
    summary: "Arquitectura de bases de datos relacionales empresariales, afinamiento de queries T-SQL, estrategias de backup y mitigación de bloqueos de transacciones.",
    description: `Apex Enterprise busca un Especialista en Bases de Datos y Rendimiento SQL para optimizar plataformas de alta concurrencia.
    
Responsabilidades:
• Diseñar y refactorizar esquemas relacionales complejos garantizando integridad referencial y atomicidad.
• Auditar planes de ejecución, resolver bloqueos (Deadlocks / Race conditions) e implementar índices óptimos.
• Diseñar políticas de backup y restauración point-in-time (PITR) para continuidad operativa.
• Estandarización de llaves primarias IDENTITY y UUIDv7 cronológicos para aplicaciones distribuidas.

Requisitos:
• Dominio exhaustivo de SQL Server (2019/2022/LocalDB), PostgreSQL y MySQL.
• Experiencia migrando bases de datos tradicionales hacia almacenes de datos analíticos.
• Enfoque de seguridad Zero Trust y cifrado de datos en reposo y en tránsito.
• Idioma: 100% Español para coordinación con clientes en España y América Latina.`,
    skills: ["SQL Server", "T-SQL", "PostgreSQL", "Índices & Optimización", "IDENTITY & UUIDv7", "Backups PITR", "C#"],
    experienceLevel: "Architect",
    benefits: ["100% Remoto con horarios flexibles", "Compensación en euros o dólares", "Plan de retiro corporativo complementario", "Capacitaciones continuas"]
  },
  {
    id: "jpv_06",
    title: "AI Applied Engineer & Data Solutions Developer",
    company: "Kuroshio Tech Labs (AI & Cloud Division)",
    companyLogo: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (Worldwide)",
    geoScope: "internacional",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "experto_ia",
    salary: "$5,800 - $8,500 USD / mes",
    salaryMin: 5800,
    salaryMax: 8500,
    score: 93,
    matchLabel: "Alta Afinidad (93%)",
    publishedDate: "Hace 1 día",
    source: "Portal Tech Global",
    url: "https://remotive.com",
    summary: "Integración de modelos Gemini y LLMs en aplicaciones empresariales, microservicios FastAPI, RAG sobre bases de datos SQL y agentes autónomos.",
    description: `Kuroshio Tech Labs expande su equipo de Inteligencia Artificial Aplicada para automatizar flujos corporativos de análisis de datos y desarrollo.
    
Responsabilidades:
• Desarrollar integraciones seguras con APIs de LLMs (Gemini 3.x, Claude, OpenAI) usando Dotprompt y Server Templates.
• Implementar barreras Pre-LLM con validación de esquemas JSON estrictos para erradicar Prompt Injection y alucinaciones.
• Construir microservicios backend con Python (FastAPI) y .NET para conectar bases de datos relacionales con agentes IA.
• Diseñar aplicaciones web y móviles interactivas para consulta conversacional sobre datos financieros y operativos.

Requisitos:
• Experiencia práctica integrando LLMs en soluciones reales de software y analítica.
• Manejo de Python, .NET/C#, SQL Server, REST APIs y arquitecturas por capas.
• Capacidad de estructurar suites de pruebas automatizadas y Quality Gates para prompts.
• Idioma: Español fluido e inglés técnico funcional.`,
    skills: ["Python", "FastAPI", "Gemini 3.x", "Prompt Engineering", ".NET 9", "SQL Server", "RAG", "Docker"],
    experienceLevel: "Senior",
    benefits: ["Bolsa de tokens y créditos cloud ilimitados para I+D", "Remoto total desde cualquier país", "Revisiones salariales semestrales en USD", "Cultura ágil orientada a entregables de valor"]
  },
  {
    id: "jpv_07",
    title: "Full Stack & Mobile Software Developer (Flutter / .NET / Python)",
    company: "Vanguardia Digital Global",
    companyLogo: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (Worldwide & LATAM)",
    geoScope: "internacional",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "analista_desarrollador",
    salary: "$5,500 - $8,200 USD / mes",
    salaryMin: 5500,
    salaryMax: 8200,
    score: 92,
    matchLabel: "Alta Afinidad (92%)",
    publishedDate: "Hace 2 días",
    source: "Remotive Tech",
    url: "https://remotive.com",
    summary: "Desarrollo de aplicaciones móviles a 60/120 FPS con Flutter y Dart, APIs en ASP.NET Core (.NET 9) y servicios de datos en Python y SQL Server.",
    description: `Buscamos un Analista Desarrollador Fullstack y Móvil para construir soluciones corporativas multiplataforma (Web, Android, iOS, Windows).
    
Responsabilidades:
• Crear aplicaciones móviles fluidas con Flutter 3.x y Dart aplicando Clean Architecture (Domain, Data, Presentation).
• Implementar persistencia offline-first con SQLite/Drift/Isar y sincronización segura con servidores centrales.
• Desarrollar Web APIs modernas en C# / .NET 9 con Dapper, EF Core y documentación OpenAPI / Scalar.
• Garantizar accesibilidad universal (WCAG 2.2 AA) y rendimiento óptimo en profiling.

Requisitos:
• Experiencia real en Flutter, Dart, C#, .NET y bases de datos relacionales (SQL Server / PostgreSQL).
• Manejo de control de versiones con Git, GitHub y flujos automatizados de CI/CD.
• Enfoque de desarrollo limpio (SOLID, DRY, KISS).
• Idioma: Español nativo; inglés técnico para lectura y desarrollo.`,
    skills: ["Flutter", "Dart", "C#", ".NET 9", "ASP.NET", "Python", "SQL Server", "Clean Architecture", "Git"],
    experienceLevel: "Senior",
    benefits: ["Sueldo en USD transferido quincenalmente", "Fondos para comprar hardware y licencias de desarrollo", "Días libres por cumpleaños y salud mental", "Ambiente de alto nivel de ingeniería"]
  },
  {
    id: "jpv_08",
    title: "Data Scientist & Predictive Analytics Specialist",
    company: "BioAnalytics & Health Intelligence",
    companyLogo: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (LATAM & Norteamérica)",
    geoScope: "latam",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "cientifico_datos",
    salary: "$5,400 - $7,800 USD / mes",
    salaryMin: 5400,
    salaryMax: 7800,
    score: 90,
    matchLabel: "Alta Afinidad (90%)",
    publishedDate: "Hace 3 días",
    source: "Arbeitnow",
    url: "https://www.arbeitnow.com",
    summary: "Modelos predictivos de series temporales, clasificación y clustering con Python (Scikit-Learn, Statsmodels), análisis exploratorio (EDA) y dashboards interactivos.",
    description: `Compañía bioanalítica internacional requiere Científico de Datos para transformar datos masivos en modelos predictivos y explicativos.
    
Responsabilidades:
• Realizar análisis exploratorio exhaustivo (EDA) con Python, Pandas, NumPy, Matplotlib y Seaborn.
• Entrenar, validar y comparar algoritmos de Machine Learning (XGBoost, Random Forest, Regresión Logística, K-Means).
• Crear dashboards interactivos de presentación de resultados con Streamlit y Power BI.
• Comunicar resultados estadísticos y probabilidades en lenguaje comprensible para la toma de decisiones clínicas y comerciales.

Requisitos:
• Formación en Ingeniería de Sistemas, Estadística o Ciencias Computacionales (valorable posgrado gerencial).
• Dominio de Python, SQL para extracción masiva y librerías de analítica de datos.
• Capacidad de documentar metodologías y explicar la causalidad detrás de los datos.
• Idioma: Español como idioma primario; inglés técnico funcional.`,
    skills: ["Python", "Scikit-Learn", "Pandas", "NumPy", "EDA", "Streamlit", "SQL", "Power BI"],
    experienceLevel: "Senior",
    benefits: ["Contrato remoto internacional", "Acceso a clusters de computación GPU para entrenamiento", "Capacitaciones anuales en congresos de analítica", "Cobertura de seguro médico"]
  },
  {
    id: "jpv_09",
    title: "Senior Power BI Developer / Reporting Specialist",
    company: "ALTEN América Latina & Global",
    companyLogo: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (LATAM)",
    geoScope: "latam",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "bi_analyst",
    salary: "$4,200 - $6,000 USD / mes",
    salaryMin: 4200,
    salaryMax: 6000,
    score: 95,
    matchLabel: "Match Épico (95%)",
    publishedDate: "Hace 1 día",
    source: "Remotive LATAM",
    url: "https://remotive.com/remote-jobs/data",
    summary: "Desarrollo de tableros de analítica avanzada con Power BI, optimización de queries SQL sobre Snowflake y SQL Server, y cálculo de KPIs de negocio.",
    description: `ALTEN México y LATAM busca Desarrollador Power BI Senior para integrarse a proyectos analíticos de escala internacional.
    
Responsabilidades:
• Diseñar soluciones visuales intuitivas y limpias aplicando estándares de diseño ejecutivo y storytelling con datos.
• Programar medidas DAX escalares y tabulares con estricta observancia del contexto de filtro y fila.
• Garantizar que los tiempos de refresco y respuesta de los reportes se mantengan bajo los 1.5 segundos.
• Colaborar con los clientes para definir la gobernanza de datos y el acceso por roles en Power BI Service.

Requisitos:
• 3+ años de experiencia intensiva con Power BI Desktop y Service.
• Manejo avanzado de SQL (Joins, agrupaciones, subconsultas).
• Experiencia creando documentación técnica clara y manuals de usuario.
• Idioma: Español 100%.`,
    skills: ["Power BI", "DAX", "SQL Server", "Power Query", "Data Modeling", "Storytelling"],
    experienceLevel: "Mid-Senior",
    benefits: ["Contrato estable en nómina remota", "Prestaciones superiores de ley", "Capacitaciones y certificaciones Microsoft gratuitas", "Bono de desempeño anual"]
  },
  {
    id: "jpv_10",
    title: "Operations & Inventory Data Specialist (Supply Chain)",
    company: "Caribe FMCG Distribution Network",
    companyLogo: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (República Dominicana y Caribe)",
    geoScope: "nacional",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "analista_comercial",
    salary: "$4,500 - $6,500 USD / mes",
    salaryMin: 4500,
    salaryMax: 6500,
    score: 94,
    matchLabel: "Alta Afinidad (94%)",
    publishedDate: "Hace 2 días",
    source: "Portal Directo RD / Caribe",
    url: "https://remotive.com/remote-jobs/data",
    summary: "Supervisión analítica de cuadres de inventario en almacenes, despachos en rampa, liquidación diaria de rutas y auditoría de facturación comercial.",
    description: `Red distribuidora líder en el Caribe busca Analista Especialista de Datos Operativos e Inventarios para monitorear la cadena de suministro.
    
Responsabilidades:
• Auditar diariamente el cuadre estricto de rampa: Carga = Entregado + Retornado + Averías (Discrepancia = 0).
• Reconciliar la facturación comercial contra los valores recaudados (efectivo, transferencias, créditos).
• Diseñar modelos de datos en Power BI para predecir puntos de reorden y rotación de productos clave.
• Analizar geocercas GPS de fuerza de ventas y rutas de entrega para optimizar la eficiencia logística.

Requisitos:
• Experiencia previa en la industria de bebidas, alimentos, cervecerías o distribución mayorista.
• Conocimiento de facturación fiscal dominicana (NCF / e-CF Ley 32-23) y ERPs comerciales.
• Experto en SQL Server, Power BI y Excel.
• Idioma: Español nativo (base en República Dominicana o Caribe).`,
    skills: ["Inventarios", "Facturación DGII", "Power BI", "SQL Server", "Excel Pro", "Logística OTIF", "SAP"],
    experienceLevel: "Senior",
    benefits: ["Sueldo en USD con depósito directo", "Flexibilidad de horario orientada a cumplimiento de cierres", "Descuentos corporativos en productos", "Plan de salud familiar"]
  },
  {
    id: "jpv_11",
    title: "Fullstack React 19 & Next.js 15 Web Developer",
    company: "Modern Cloud Studio",
    companyLogo: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (LATAM & EE.UU.)",
    geoScope: "latam",
    modality: "remoto",
    language: "espanol",
    jobType: "full-time",
    roleCategory: "analista_desarrollador",
    salary: "$5,200 - $7,500 USD / mes",
    salaryMin: 5200,
    salaryMax: 7500,
    score: 89,
    matchLabel: "Alta Afinidad (89%)",
    publishedDate: "Hace 3 días",
    source: "WeWorkRemotely",
    url: "https://weworkremotely.com/",
    summary: "Desarrollo frontend moderno con React 19, Next.js 15, Tailwind CSS y consumo de APIs RESTful en C# y Python.",
    description: `Estudio de desarrollo digital busca Desarrollador Frontend Fullstack para plataformas de alto impacto visual y rendimiento.
    
Responsabilidades:
• Crear interfaces modernas y responsivas con React 19 (Server Components, Actions) y Next.js 15.
• Estilizar con Tailwind CSS v4 garantizando alto contraste y accesibilidad WCAG 2.2 AA.
• Integrar APIs de backend en C# (.NET) y Python con manejo eficiente de caché y revalidación.
• Implementar pruebas unitarias y de integración de componentes.

Requisitos:
• Experiencia sólida con React, TypeScript/JavaScript, HTML5 semántico y CSS moderno.
• Manejo de Git, flujos de PRs y despliegues en Vercel o Cloudflare.
• Comunicación en español e inglés técnico.`,
    skills: ["React", "Next.js", "JavaScript", "HTML5/CSS3", "Tailwind CSS", "Git", "REST APIs", ".NET"],
    experienceLevel: "Mid-Senior",
    benefits: ["Contrato de prestación de servicios en USD", "Cero burocracia, cultura técnica y orientada a producto", "Soporte de equipo senior", "Días feriados flexibles"]
  },
  {
    id: "jpv_12",
    title: "Lead Data Architect & Warehouse Specialist",
    company: "CloudScale Systems International",
    companyLogo: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=100&h=100&fit=crop&crop=faces",
    location: "100% Remoto (Worldwide)",
    geoScope: "internacional",
    modality: "remoto",
    language: "ingles_tecnico",
    jobType: "full-time",
    roleCategory: "ingeniero_datos",
    salary: "$6,500 - $9,500 USD / mes",
    salaryMin: 6500,
    salaryMax: 9500,
    score: 91,
    matchLabel: "Alta Afinidad (91%)",
    publishedDate: "Hace 4 días",
    source: "HackerNews Hiring",
    url: "https://remotive.com/remote-jobs/data",
    summary: "Arquitectura corporativa de Data Warehouses, diseño de esquemas en estrella, gobernanza de datos y particionamiento de bases de datos masivas.",
    description: `CloudScale Systems busca un Arquitecto de Datos para liderar el diseño conceptual y físico de almacenes de datos analíticos.
    
Responsabilidades:
• Establecer las directrices de modelado dimensional Kimball para múltiples líneas de negocio.
• Definir estrategias de particionamiento, indexación y agregación para consultas sub-segundo.
• Coordinar la integración de orígenes legados (ERPs, transaccionales) hacia el Data Lakehouse corporativo.
• Asegurar el cumplimiento de políticas de seguridad, auditoría y enmascaramiento de datos sensibles.

Requisitos:
• 6+ años en arquitectura de datos y modelado relacional y dimensional.
• Experto en SQL Server, PostgreSQL, BigQuery o Snowflake.
• Capacidad demostrada para liderar planes maestros y comités de gobernanza de software y datos.
• Inglés técnico para documentación y especificaciones de arquitectura.`,
    skills: ["Data Architecture", "SQL Server", "Kimball Star Schema", "BigQuery", "ETL", "PostgreSQL", "Python"],
    experienceLevel: "Lead",
    benefits: ["Compensación premium en USD", "Plan accionario (Stock Options)", "Horario flexible de trabajo por objetivos", "Presupuesto para setup de oficina en casa"]
  }
];

// Exportación universal
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SEED_JOBS };
}
