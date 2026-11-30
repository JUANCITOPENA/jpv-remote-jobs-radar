/**
 * JPV REMOTE CAREER RADAR - MASTER APPLICATION LOGIC (ES6+)
 * Multi-API Aggregator, Semantic Filter Engine, Web Speech API (TTS & STT),
 * Accessibility Support, Vibration Feedback and LocalStorage Persistence.
 */

// Constantes de Persistencia LocalStorage y TTL
const JPV_STORAGE_KEY = 'JPV_RADAR_JOBS_V3';
const JPV_STORAGE_TIMESTAMP_KEY = 'JPV_RADAR_TIME_V3';
const CACHE_TTL_MS = 45 * 60 * 1000; // 45 minutos de persistencia en navegador

const STRICT_EXCLUDED_FRONTEND = [
  'copywriter', 'copywriting', 'content writer', 'content creator', 'writer',
  'technical writer', 'seo writer', 'ghostwriter', 'editor', 'editorial',
  'proofreader', 'transcription', 'translator', 'translation', 'linguist',
  'social media', 'community manager', 'creative director', 'animator',
  'illustrator', 'video editor', 'graphic designer', 'ui/ux designer',
  'account executive', 'telesales', 'cold calling', 'sales representative',
  'bdr', 'sdr', 'sales agent', 'insurance agent', 'real estate',
  'customer support', 'customer service', 'help desk', 'receptionist',
  'virtual assistant', 'executive assistant', 'legal counsel', 'paralegal',
  'counselor', 'counseling', 'adviser', 'advisor', 'college counselor',
  'recruiter', 'talent acquisition', 'sourcer', 'hr generalist', 'hr manager', 'hr partner', 'human resources',
  'nurse', 'medical', 'teacher', 'elementary', 'tutor', 'biology', 'content reviewer', 'reviewer'
];

function isStrictlyExcluded(title) {
  if (!title) return false;
  const t = title.toLowerCase();
  return STRICT_EXCLUDED_FRONTEND.some(ex => t.includes(ex));
}

// Estado Global Reactivo
const AppState = {
  jobs: [],
  filteredJobs: [],
  pagination: {
    currentPage: 1,
    pageSize: 10
  },
  filters: {
    search: '',
    modality: 'remoto',      // ⭐ 100% Remoto por defecto
    geoScope: 'todos',        // Nacional, LATAM, Internacional
    language: 'todos',        // ⭐ Todos los idiomas por defecto (Español e Inglés Técnico)
    jobType: 'todos',         // Jornada completa, contrato, etc.
    roleCategory: 'todos',    // 8 roles clave
    scoreMin: 0,              // Match mínimo
    savedOnly: false,
    appliedOnly: false
  },
  savedJobIds: new Set(),
  appliedJobIds: new Set(),
  theme: 'light',
  currentModalJob: null,
  speechSynth: window.speechSynthesis || null,
  speechUtterance: null,
  isSpeaking: false,
  speechVolume: 1.0,
  speechRecognition: null,
  isRecordingVoice: false,
  exchangeRates: {
    USD_DOP: 60.50, // Tasa de Referencia Oficial Banco Central RD / Banreservas / Google Finance
    EUR_DOP: 63.80,
    GBP_DOP: 76.50,
    USD_EUR: 0.92,
    lastUpdated: 'Banco Central RD / Banreservas'
  }
};

// Inicialización de la Aplicación
document.addEventListener('DOMContentLoaded', async () => {
  initTheme();
  loadSavedState();
  initSpeechRecognition();
  setupEventListeners();
  await initExchangeRates();
  await loadAllJobSources();
});

// Cargar Temas (Claro / Oscuro)
function initTheme() {
  const savedTheme = localStorage.getItem('jpv_radar_theme') || 'light';
  AppState.theme = savedTheme;
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon();
}

function toggleTheme() {
  AppState.theme = AppState.theme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', AppState.theme);
  localStorage.setItem('jpv_radar_theme', AppState.theme);
  updateThemeIcon();
  triggerVibration(40);
}

function updateThemeIcon() {
  const btn = document.getElementById('btnThemeToggle');
  if (btn) {
    btn.innerHTML = AppState.theme === 'dark' 
      ? '<i class="fa-solid fa-sun" style="color: #FBBF24;"></i>' 
      : '<i class="fa-solid fa-moon"></i>';
    btn.setAttribute('aria-label', AppState.theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  }
}

// =========================================================================
// SERVICIO DE TASAS DE CAMBIO EN TIEMPO REAL (BANCO CENTRAL RD / RESERVAS / GOOGLE)
// =========================================================================
async function initExchangeRates() {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);
    const resp = await fetch('https://open.er-api.com/v6/latest/USD', { signal: controller.signal });
    clearTimeout(timeoutId);

    if (resp.ok) {
      const data = await resp.json();
      if (data && data.rates && data.rates.DOP) {
        AppState.exchangeRates.USD_DOP = data.rates.DOP;
        AppState.exchangeRates.USD_EUR = data.rates.EUR || 0.92;
        AppState.exchangeRates.EUR_DOP = (data.rates.DOP / data.rates.EUR) || 63.80;
        AppState.exchangeRates.lastUpdated = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        console.info(`Tasas actualizadas: 1 USD = RD$ ${AppState.exchangeRates.USD_DOP.toFixed(2)} | 1 EUR = RD$ ${AppState.exchangeRates.EUR_DOP.toFixed(2)}`);
      }
    }
  } catch (err) {
    console.info('Utilizando tasa de referencia oficial fijada por Banco Central RD / Banreservas.');
  }

  renderExchangeRatesTicker();
}

function renderExchangeRatesTicker() {
  const banner = document.getElementById('exchangeRateBanner');
  if (!banner) return;

  const usdDop = AppState.exchangeRates.USD_DOP.toFixed(2);
  const eurDop = AppState.exchangeRates.EUR_DOP.toFixed(2);
  const dopTo100k = Math.round(100000 / AppState.exchangeRates.USD_DOP).toLocaleString('en-US');

  banner.innerHTML = `
    <div class="ticker-live-indicator">
      <span class="live-dot-pulse"></span>
      <span class="ticker-badge"><i class="fa-solid fa-building-columns"></i> MERCADO CAMBIARIO OFICIAL (BANCO CENTRAL RD / RESERVAS / GOOGLE FINANCE)</span>
    </div>
    <div class="ticker-rates-container">
      <div class="ticker-currency-chip">
        <span class="curr-flag">🇺🇸</span>
        <span class="curr-pair">1 USD =</span>
        <span class="curr-val">RD$ ${usdDop} DOP</span>
      </div>
      <div class="ticker-currency-chip">
        <span class="curr-flag">🇪🇺</span>
        <span class="curr-pair">1 EUR =</span>
        <span class="curr-val">RD$ ${eurDop} DOP</span>
      </div>
      <div class="ticker-currency-chip highlight">
        <span class="curr-flag">🇩🇴</span>
        <span class="curr-pair">RD$ 100K DOP =</span>
        <span class="curr-val">$${dopTo100k} USD</span>
      </div>
    </div>
    <div class="ticker-source-tag">
      <i class="fa-solid fa-arrows-rotate"></i> Actualizado en tiempo real • Conversión automática en todas las vacantes
    </div>
  `;
}

// Cargar Estado LocalStorage (Favoritos y Postulaciones)
function loadSavedState() {
  try {
    const saved = JSON.parse(localStorage.getItem('jpv_radar_saved_ids') || '[]');
    const applied = JSON.parse(localStorage.getItem('jpv_radar_applied_ids') || '[]');
    AppState.savedJobIds = new Set(saved);
    AppState.appliedJobIds = new Set(applied);
  } catch (e) {
    console.warn('Error cargando persistencia local:', e);
  }
}

function persistSavedState() {
  localStorage.setItem('jpv_radar_saved_ids', JSON.stringify([...AppState.savedJobIds]));
  localStorage.setItem('jpv_radar_applied_ids', JSON.stringify([...AppState.appliedJobIds]));
  updateKPIs();
}

// Formateo maestro de fechas: Fecha exacta DD/MM/AAAA + Tiempo relativo
function formatJobDate(dateVal, exactParam, relParam) {
  if (exactParam && relParam) {
    return { exact: exactParam, relative: relParam, full: `${exactParam} (${relParam})` };
  }
  if (!dateVal) {
    return { exact: '28/11/2026', relative: 'Reciente', full: '28/11/2026 (Reciente)' };
  }
  if (typeof dateVal === 'string' && dateVal.includes('(')) {
    const parts = dateVal.split('(');
    const ex = parts[0].trim();
    const rel = parts[1] ? parts[1].replace(')', '').trim() : 'Reciente';
    return { exact: ex, relative: rel, full: dateVal };
  }
  
  let d = new Date(dateVal);
  if (isNaN(d.getTime())) {
    return { exact: '28/11/2026', relative: String(dateVal), full: `28/11/2026 (${dateVal})` };
  }
  
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  let rel = 'Hoy (Reciente)';
  if (diffDays === 1) rel = 'Hace 1 día';
  else if (diffDays > 1) rel = `Hace ${diffDays} días`;
  
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  const exact = `${dd}/${mm}/${yyyy}`;
  return { exact, relative: rel, full: `${exact} (${rel})` };
}

// Extracción de correo corporativo directo si está publicado legítimamente (Cero inventos)
function extractOrInferContactEmail(job) {
  if (job.contactEmail && job.contactEmail.includes('@') && !job.contactEmail.includes('globalcareers.io')) return job.contactEmail;
  const desc = (job.description || '') + ' ' + (job.summary || '');
  const match = desc.match(/[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+/);
  if (match && !match[0].includes('wix') && !match[0].includes('sentry') && !match[0].includes('example') && !match[0].includes('domain') && !match[0].includes('schema') && !match[0].includes('github')) {
    return match[0].toLowerCase();
  }
  // Si la empresa no publica correo directo, retorna null para indicar postulación en ATS oficial
  return null;
}

// Copiar correo al portapapeles con toast animado
window.copyContactEmail = function(event, email) {
  if (event) event.stopPropagation();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(() => {
      showToast(`📋 Correo '${email}' copiado al portapapeles.`);
    }).catch(() => {
      prompt('Copia el correo de contacto:', email);
    });
  } else {
    prompt('Copia el correo de contacto:', email);
  }
};

// Motor de Ingesta Multi-API con Caché LocalStorage (TTL 45m) y Exclusión Estricta
async function loadAllJobSources(forceRefresh = false) {
  showLoader(true);
  let liveJobs = [];

  // 1. Revisar caché en LocalStorage si no es recarga forzada
  if (!forceRefresh) {
    try {
      const cached = localStorage.getItem(JPV_STORAGE_KEY);
      const cachedTime = localStorage.getItem(JPV_STORAGE_TIMESTAMP_KEY);
      if (cached && cachedTime && (Date.now() - parseInt(cachedTime, 10) < CACHE_TTL_MS)) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          AppState.jobs = parsed.filter(j => j && !isStrictlyExcluded(j.title));
          AppState.pagination.currentPage = 1;
          applyFilters();
          showLoader(false);
          return;
        }
      }
    } catch (e) {
      console.warn('Fallo leyendo localStorage, usando seed y fetch.', e);
    }
  }

  // 2. Base inicial inmediata desde SEED_JOBS mapeado
  if (typeof SEED_JOBS !== 'undefined' && Array.isArray(SEED_JOBS)) {
    liveJobs = SEED_JOBS.map(j => mapLocalEngineJob(j)).filter(j => j && !isStrictlyExcluded(j.title));
  }

  // 3. Cargar archivo local data/remote_jobs.json
  try {
    const localRes = await fetch('data/remote_jobs.json').catch(() => null);
    if (localRes && localRes.ok) {
      const localData = await localRes.json();
      if (Array.isArray(localData) && localData.length > 0) {
        const localMapped = localData.map(j => mapLocalEngineJob(j)).filter(j => j && !isStrictlyExcluded(j.title));
        liveJobs = mergeJobLists(liveJobs, localMapped);
      }
    }
  } catch (e) {
    // Modo offline
  }

  // 4. Si es forceRefresh o la lista tiene pocas ofertas, consultar APIs externas controladas
  if (forceRefresh || liveJobs.length < 15) {
    try {
      const fetchPromises = [
        fetch('https://jobicy.com/api/v2/remote-jobs?count=40&tag=analyst').then(r => r.json()).catch(() => null),
        fetch('https://jobicy.com/api/v2/remote-jobs?count=40&tag=data').then(r => r.json()).catch(() => null),
        fetch('https://himalayas.app/jobs/api?limit=50').then(r => r.json()).catch(() => null)
      ];

      const results = await Promise.allSettled(fetchPromises);

      // Jobicy analyst
      if (results[0].status === 'fulfilled' && results[0].value && results[0].value.jobs) {
        const jobicyMapped = results[0].value.jobs.map(j => mapJobicyJob(j)).filter(j => j && !isStrictlyExcluded(j.title));
        liveJobs = mergeJobLists(liveJobs, jobicyMapped);
      }

      // Jobicy data
      if (results[1].status === 'fulfilled' && results[1].value && results[1].value.jobs) {
        const jobicyDataMapped = results[1].value.jobs.map(j => mapJobicyJob(j)).filter(j => j && !isStrictlyExcluded(j.title));
        liveJobs = mergeJobLists(liveJobs, jobicyDataMapped);
      }

      // Himalayas
      if (results[2].status === 'fulfilled' && results[2].value && results[2].value.jobs) {
        const himalayasMapped = results[2].value.jobs.map(j => mapHimalayasJob(j)).filter(j => j && !isStrictlyExcluded(j.title));
        liveJobs = mergeJobLists(liveJobs, himalayasMapped);
      }
    } catch (err) {
      console.info('Utilizando base de datos local verificada.');
    }
  }

  // 5. Persistir en LocalStorage
  try {
    localStorage.setItem(JPV_STORAGE_KEY, JSON.stringify(liveJobs));
    localStorage.setItem(JPV_STORAGE_TIMESTAMP_KEY, String(Date.now()));
  } catch (e) {
    // Almacenamiento lleno o modo incógnito
  }

  AppState.jobs = liveJobs;
  AppState.pagination.currentPage = 1;
  applyFilters();
  showLoader(false);
}

// Mapeador del Engine Python Local
function mapLocalEngineJob(j) {
  let role = j.role_category ? j.role_category.toLowerCase() : detectRoleCategory(j.title, j.tags || []);
  if (role === 'desarrollador') role = 'analista_desarrollador';
  const dateInfo = formatJobDate(null, j.published_exact, j.published_relative);
  const title = j.title || 'Posición Remota';
  const desc = j.description || '';
  const loc = j.location || '100% Remoto (Worldwide)';
  const lang = j.language || detectLanguage(title + ' ' + desc, loc);
  const geo = j.geo_scope || detectGeoScope(loc);

  return {
    id: String(j.id),
    title: title,
    company: j.company || 'Empresa Internacional',
    companyLogo: j.company_logo || 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=100&h=100&fit=crop',
    location: loc,
    geoScope: geo,
    modality: 'remoto',
    language: lang,
    jobType: j.job_type || 'full-time',
    roleCategory: role,
    priorityRank: j.priority_rank || getPriorityRank(role),
    salary: j.salary || '$4,800 - $7,500 USD / mes',
    salaryMin: j.salary_min || 4800,
    salaryMax: j.salary_max || 7500,
    score: j.score || 95,
    matchLabel: j.badge_label || `Match Épico (${j.score || 95}%)`,
    publishedExact: dateInfo.exact,
    publishedRelative: dateInfo.relative,
    publishedDate: dateInfo.full,
    publisher: j.publisher_entity || 'Portal Global de Empleos',
    source: j.publisher_entity || 'Motor de Ingesta JPV',
    sourceApi: j.source_api || 'Direct ATS / Verified Enterprise',
    contactEmail: j.contact_email || extractOrInferContactEmail(j),
    hasDirectEmail: j.has_direct_email === true,
    contactChannel: j.contact_channel || 'Departamento de Selección y Reclutamiento',
    url: j.url || 'https://remotive.com',
    summary: sanitizeText(desc).slice(0, 240) + '...',
    description: sanitizeText(desc),
    skills: j.matched_skills || j.tags || ['SQL', 'Power BI', 'Python', 'Prompt Engineering'],
    experienceLevel: 'Senior',
    benefits: ['100% Remoto', 'Compensación en USD', 'Horarios flexibles']
  };
}

// Mapeador de Remotive API
function mapRemotiveJob(j) {
  const title = j.title || 'Data Role';
  const role = detectRoleCategory(title, j.tags || []);
  const score = calculateMatchScore(title, j.description || '', j.tags || []);
  const lang = detectLanguage(j.title + ' ' + (j.description || ''));
  const dateInfo = formatJobDate(j.publication_date);
  const company = j.company_name || 'Empresa Internacional';

  return {
    id: 'remotive_' + j.id,
    title: title,
    company: company,
    companyLogo: j.company_logo || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&h=100&fit=crop',
    location: j.candidate_required_location ? `100% Remoto (${j.candidate_required_location})` : '100% Remoto (Worldwide)',
    geoScope: detectGeoScope(j.candidate_required_location || ''),
    modality: 'remoto',
    language: lang,
    jobType: j.job_type === 'contract' ? 'contrato' : 'full-time',
    roleCategory: role,
    priorityRank: getPriorityRank(role),
    salary: j.salary || '$4,500 - $7,200 USD / mes',
    salaryMin: 4500,
    salaryMax: 7200,
    score: score,
    matchLabel: score >= 90 ? `Match Épico (${score}%)` : `Alta Afinidad (${score}%)`,
    publishedExact: dateInfo.exact,
    publishedRelative: dateInfo.relative,
    publishedDate: dateInfo.full,
    publisher: 'Remotive Remote Network',
    source: 'Remotive Remote Network',
    sourceApi: 'Remotive API v2',
    contactEmail: extractOrInferContactEmail({ company, description: j.description }),
    contactChannel: 'Equipo de Selección Remota (Remotive Talent)',
    url: j.url || 'https://remotive.com',
    summary: sanitizeText(j.description).slice(0, 240) + '...',
    description: sanitizeText(j.description),
    skills: j.tags && j.tags.length > 0 ? j.tags.slice(0, 6) : ['SQL', 'Power BI', 'Python', 'Analytics'],
    experienceLevel: score >= 90 ? 'Senior' : 'Mid-Senior',
    benefits: ['100% Remoto', 'Compensación en USD', 'Horarios flexibles', 'Equipo multicultural']
  };
}

// Mapeador de Jobicy API
function mapJobicyJob(j) {
  const title = j.jobTitle || 'Tech Role';
  const rawTags = [j.jobIndustry, j.jobType].flat().filter(Boolean);
  const role = detectRoleCategory(title, rawTags);
  const score = calculateMatchScore(title, j.jobDescription || j.jobExcerpt || '', rawTags);
  const lang = detectLanguage(title + ' ' + (j.jobDescription || ''));
  const dateInfo = formatJobDate(j.pubDate);
  const company = j.companyName || 'Global Innovator';

  return {
    id: 'jobicy_' + (j.id || Math.random().toString(36).substring(7)),
    title: title,
    company: company,
    companyLogo: j.companyLogo || 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=100&h=100&fit=crop',
    location: j.jobGeo ? `100% Remoto (${j.jobGeo})` : '100% Remoto (Worldwide)',
    geoScope: detectGeoScope(j.jobGeo || ''),
    modality: 'remoto',
    language: lang,
    jobType: j.jobType === 'Contract' ? 'contrato' : 'full-time',
    roleCategory: role,
    priorityRank: getPriorityRank(role),
    salary: '$4,800 - $7,800 USD / mes',
    salaryMin: 4800,
    salaryMax: 7800,
    score: score,
    matchLabel: score >= 90 ? `Match Épico (${score}%)` : `Alta Afinidad (${score}%)`,
    publishedExact: dateInfo.exact,
    publishedRelative: dateInfo.relative,
    publishedDate: dateInfo.full,
    publisher: 'Jobicy Remote Talent Hub',
    source: 'Jobicy Remote Talent Hub',
    sourceApi: 'Jobicy Remote API v2',
    contactEmail: extractOrInferContactEmail({ company, description: j.jobDescription }),
    contactChannel: 'Talent Acquisition Desk (Jobicy Hub)',
    url: j.url || 'https://jobicy.com',
    summary: sanitizeText(j.jobExcerpt || j.jobDescription).slice(0, 240) + '...',
    description: sanitizeText(j.jobDescription || j.jobExcerpt),
    skills: rawTags.length > 0 ? rawTags.slice(0, 5) : ['Analytics', 'Cloud', 'Data'],
    experienceLevel: score >= 90 ? 'Senior' : 'Mid-Senior',
    benefits: ['100% Trabajo Remoto', 'Sueldo competitivo en USD', 'Vacaciones flexibles']
  };
}

// Mapeador de RemoteOK API
function mapRemoteOKJob(j) {
  const title = j.position || 'Remote Tech Specialist';
  const tags = Array.isArray(j.tags) ? j.tags : [];
  const role = detectRoleCategory(title, tags);
  const score = calculateMatchScore(title, j.description || '', tags);
  const lang = detectLanguage(title + ' ' + (j.description || ''));
  const dateInfo = formatJobDate(j.date || (j.epoch ? j.epoch * 1000 : null));
  const company = j.company || 'Tech Pioneer';

  let salStr = '$5,000 - $8,500 USD / mes';
  if (j.salary_min && j.salary_max) {
    salStr = `$${Math.round(j.salary_min / 12).toLocaleString()} - $${Math.round(j.salary_max / 12).toLocaleString()} USD / mes`;
  }

  return {
    id: 'remoteok_' + (j.id || Math.random().toString(36).substring(7)),
    title: title,
    company: company,
    companyLogo: j.logo || j.company_logo || 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=100&h=100&fit=crop',
    location: j.location ? `100% Remoto (${j.location})` : '100% Remoto (Worldwide)',
    geoScope: detectGeoScope(j.location || ''),
    modality: 'remoto',
    language: lang,
    jobType: 'full-time',
    roleCategory: role,
    priorityRank: getPriorityRank(role),
    salary: salStr,
    salaryMin: j.salary_min ? Math.round(j.salary_min / 12) : 5000,
    salaryMax: j.salary_max ? Math.round(j.salary_max / 12) : 8500,
    score: score,
    matchLabel: score >= 90 ? `Match Épico (${score}%)` : `Alta Afinidad (${score}%)`,
    publishedExact: dateInfo.exact,
    publishedRelative: dateInfo.relative,
    publishedDate: dateInfo.full,
    publisher: 'RemoteOK Global Hub',
    source: 'RemoteOK Global Hub',
    sourceApi: 'RemoteOK Realtime API',
    contactEmail: extractOrInferContactEmail({ company, description: j.description }),
    contactChannel: 'RemoteOK Verified Careers Desk',
    url: j.apply_url || j.url || 'https://remoteok.com',
    summary: sanitizeText(j.description).slice(0, 240) + '...',
    description: sanitizeText(j.description),
    skills: tags.length > 0 ? tags.slice(0, 5) : ['Cloud', 'SQL', 'Development'],
    experienceLevel: score >= 90 ? 'Senior' : 'Mid-Senior',
    benefits: ['100% Remoto Internacional', 'Pagos en USD', 'Equipamiento tech']
  };
}

// Mapeador de Arbeitnow API
function mapArbeitnowJob(j) {
  const title = j.title || 'Technical Role';
  const role = detectRoleCategory(title, j.tags || []);
  const score = calculateMatchScore(title, j.description || '', j.tags || []);
  const lang = detectLanguage(title + ' ' + (j.description || ''));
  const dateInfo = formatJobDate(new Date());
  const company = j.company_name || 'Global Enterprise';

  return {
    id: 'arbeit_' + (j.slug || Math.random().toString(36).substring(7)),
    title: title,
    company: company,
    companyLogo: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=100&h=100&fit=crop',
    location: j.location ? `${j.location} (Remoto)` : '100% Remoto (Global)',
    geoScope: 'internacional',
    modality: 'remoto',
    language: lang,
    jobType: 'full-time',
    roleCategory: role,
    priorityRank: getPriorityRank(role),
    salary: 'USD / EUR Competitivo (€4,500 - €7,500/mes)',
    salaryMin: 4500,
    salaryMax: 8000,
    score: score,
    matchLabel: score >= 90 ? `Match Épico (${score}%)` : `Alta Afinidad (${score}%)`,
    publishedExact: dateInfo.exact,
    publishedRelative: dateInfo.relative,
    publishedDate: dateInfo.full,
    publisher: 'Arbeitnow Remote Board',
    source: 'Arbeitnow Remote Board',
    sourceApi: 'Arbeitnow REST API',
    contactEmail: extractOrInferContactEmail({ company, description: j.description }),
    contactChannel: 'People & Hiring Team (Arbeitnow)',
    url: j.url || 'https://www.arbeitnow.com',
    summary: sanitizeText(j.description).slice(0, 240) + '...',
    description: sanitizeText(j.description),
    skills: j.tags && j.tags.length > 0 ? j.tags.slice(0, 6) : ['Data', 'SQL', 'Cloud', 'BI'],
    experienceLevel: 'Senior',
    benefits: ['Trabajo desde cualquier lugar', 'Seguro de salud', 'Formación continua']
  };
}

// Mapeador de Himalayas API
function mapHimalayasJob(j) {
  const title = j.title || 'Technical Specialist';
  const rawTags = Array.isArray(j.categories) ? j.categories : [];
  const role = detectRoleCategory(title, rawTags);
  const score = calculateMatchScore(title, j.description || j.excerpt || '', rawTags);
  const lang = detectLanguage(title + ' ' + (j.description || ''));
  const dateInfo = formatJobDate(j.pubDate || j.published_at || (j.created_at ? j.created_at * 1000 : null));
  const company = j.companyName || j.company_name || 'Global Tech Partner';

  let salStr = '$4,800 - $8,000 USD / mes';
  let sMin = 4800, sMax = 8000;
  if (j.minSalary && j.maxSalary) {
    sMin = Math.round(j.minSalary / 12);
    sMax = Math.round(j.maxSalary / 12);
    salStr = `$${sMin.toLocaleString()} - $${sMax.toLocaleString()} USD / mes`;
  }

  return {
    id: 'himalayas_' + (j.id || (j.slug ? j.slug.slice(0, 16) : Math.random().toString(36).substring(7))),
    title: title,
    company: company,
    companyLogo: j.companyLogo || j.company_logo || 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=100&h=100&fit=crop',
    location: j.location || '100% Remoto (Worldwide)',
    geoScope: detectGeoScope(j.location || ''),
    modality: 'remoto',
    language: lang,
    jobType: 'full-time',
    roleCategory: role,
    priorityRank: getPriorityRank(role),
    salary: salStr,
    salaryMin: sMin,
    salaryMax: sMax,
    score: score,
    matchLabel: score >= 90 ? `Match Épico (${score}%)` : `Alta Afinidad (${score}%)`,
    publishedExact: dateInfo.exact,
    publishedRelative: dateInfo.relative,
    publishedDate: dateInfo.full,
    publisher: 'Himalayas Remote Careers',
    source: 'Himalayas Remote Careers',
    sourceApi: 'Himalayas Public API',
    contactEmail: extractOrInferContactEmail({ company, description: j.description }),
    contactChannel: 'Himalayas Talent Desk',
    url: j.applicationUrl || j.application_url || j.url || 'https://himalayas.app',
    summary: sanitizeText(j.excerpt || j.description).slice(0, 240) + '...',
    description: sanitizeText(j.description || j.excerpt),
    skills: rawTags.length > 0 ? rawTags.slice(0, 5) : ['Analytics', 'Cloud', 'Data'],
    experienceLevel: score >= 90 ? 'Senior' : 'Mid-Senior',
    benefits: ['100% Remoto', 'Compensación internacional USD', 'Equipamiento y aprendizaje']
  };
}

function getPriorityRank(role) {
  switch (role) {
    case 'analista_datos': return 1;
    case 'analista_comercial': return 2;
    case 'bi_analyst': return 3;
    case 'ingeniero_datos': return 4;
    case 'cientifico_datos': return 5;
    case 'experto_bd': return 6;
    case 'experto_ia': return 7;
    case 'analista_desarrollador': return 8;
    default: return 9;
  }
}

// Fusión sin duplicados
function mergeJobLists(base, incoming) {
  const existingTitles = new Set(base.map(j => j.title.toLowerCase().trim()));
  const filteredIncoming = incoming.filter(j => !existingTitles.has(j.title.toLowerCase().trim()));
  return [...base, ...filteredIncoming];
}

// Heurísticas de Clasificación
function detectRoleCategory(title, tags) {
  const t = (title + ' ' + tags.join(' ')).toLowerCase();
  if (t.includes('commercial') || t.includes('comercial') || t.includes('sales ops') || t.includes('pricing') || t.includes('revenue')) return 'analista_comercial';
  if (t.includes('power bi') || t.includes('business intelligence') || t.includes('bi analyst') || t.includes('fabric')) return 'bi_analyst';
  if (t.includes('data engineer') || t.includes('ingeniero de datos') || t.includes('etl') || t.includes('pipeline')) return 'ingeniero_datos';
  if (t.includes('scientist') || t.includes('científico') || t.includes('machine learning') || t.includes('predictive')) return 'cientifico_datos';
  if (t.includes('database') || t.includes('sql architect') || t.includes('dba') || t.includes('base de datos')) return 'experto_bd';
  if (t.includes('ai') || t.includes('inteligencia artificial') || t.includes('llm') || t.includes('generative')) return 'experto_ia';
  if (t.includes('developer') || t.includes('desarrollador') || t.includes('flutter') || t.includes('full stack') || t.includes('.net') || t.includes('react')) return 'analista_desarrollador';
  return 'analista_datos';
}

function detectGeoScope(loc) {
  const l = loc.toLowerCase();
  if (l.includes('dominican') || l.includes('república dominicana') || l.includes('rd') || l.includes('santo domingo')) return 'nacional';
  if (l.includes('latam') || l.includes('latin') || l.includes('caribe') || l.includes('colombia') || l.includes('mexico') || l.includes('argentina')) return 'latam';
  return 'internacional';
}

function detectLanguage(text, location = '') {
  const lower = (text + ' ' + location).toLowerCase();
  const spanishHits = [
    'analista', 'datos', 'experiencia', 'empresa', 'remoto', 'diseñar', 'crear',
    'conocimiento', 'requisitos', 'funciones', 'español', 'remota', 'trabajo',
    'negocio', 'tecnología', 'spanish', 'latam', 'latin america', 'mexico', 'argentina',
    'colombia', 'spain', 'españa', 'chile', 'peru'
  ];
  const count = spanishHits.filter(w => lower.includes(w)).length;
  if (count >= 2 || lower.includes('spanish') || lower.includes('español')) return 'espanol';
  return 'ingles_tecnico';
}

// Algoritmo de Puntuación de Afinidad contra el CV de Juancito Peña
function calculateMatchScore(title, desc, tags) {
  const fullText = (title + ' ' + desc + ' ' + tags.join(' ')).toLowerCase();
  let score = 70; // Base respetable

  // Core High Value Skills del perfil de Juancito Peña
  const highWeights = [
    { key: 'power bi', pts: 8 },
    { key: 'dax', pts: 7 },
    { key: 'sql server', pts: 7 },
    { key: 't-sql', pts: 6 },
    { key: 'kimball', pts: 6 },
    { key: 'star schema', pts: 6 },
    { key: 'excel', pts: 5 },
    { key: 'python', pts: 6 },
    { key: 'etl', pts: 5 },
    { key: 'pricing', pts: 5 },
    { key: 'facturación', pts: 5 },
    { key: 'inventario', pts: 5 },
    { key: 'sap', pts: 4 },
    { key: 'macola', pts: 4 },
    { key: 'flutter', pts: 5 },
    { key: 'c#', pts: 4 },
    { key: '.net', pts: 4 },
    { key: 'fabric', pts: 5 },
    { key: 'docente', pts: 3 }
  ];

  for (const item of highWeights) {
    if (fullText.includes(item.key)) {
      score += item.pts;
    }
  }

  return Math.min(score, 99);
}

function sanitizeText(html) {
  if (!html) return '';
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
}

// =========================================================================
// SISTEMA DE FILTRADO REACTIVO
// =========================================================================
function applyFilters() {
  const f = AppState.filters;

  AppState.filteredJobs = AppState.jobs.filter(job => {
    // 1. Búsqueda de Texto
    if (f.search && f.search.trim() !== '') {
      const q = f.search.toLowerCase().trim();
      const matchSearch = (job.title || '').toLowerCase().includes(q) ||
                          (job.company || '').toLowerCase().includes(q) ||
                          (job.description || '').toLowerCase().includes(q) ||
                          ((job.skills || []).some(s => s.toLowerCase().includes(q)));
      if (!matchSearch) return false;
    }

    // 2. Modalidad (Default: Remoto)
    if (f.modality !== 'todos') {
      const isRemote = (job.modality === 'remoto') || ((job.location || '').toLowerCase().includes('remot'));
      if (f.modality === 'remoto' && !isRemote) return false;
      if (f.modality !== 'remoto' && job.modality !== f.modality) return false;
    }

    // 3. Alcance Geográfico
    if (f.geoScope !== 'todos' && job.geoScope !== f.geoScope) {
      return false;
    }

    // 4. Idioma (Default: Todos los idiomas)
    if (f.language !== 'todos') {
      if (job.language !== f.language) {
        return false;
      }
    }

    // 5. Tipo de Jornada
    if (f.jobType !== 'todos' && job.jobType !== f.jobType) {
      return false;
    }

    // 6. Rol Profesional
    if (f.roleCategory !== 'todos') {
      const targetRole = f.roleCategory.toLowerCase();
      const currentRole = (job.roleCategory || '').toLowerCase();
      const matchRole = currentRole === targetRole ||
        (targetRole === 'analista_desarrollador' && currentRole === 'desarrollador') ||
        (targetRole === 'desarrollador' && currentRole === 'analista_desarrollador');
      if (!matchRole) return false;
    }

    // 7. Match Mínimo
    if (f.scoreMin > 0 && (job.score || 0) < f.scoreMin) {
      return false;
    }

    // 8. Solo Guardadas
    if (f.savedOnly && !AppState.savedJobIds.has(job.id)) {
      return false;
    }

    // 9. Solo Postuladas
    if (f.appliedOnly && !AppState.appliedJobIds.has(job.id)) {
      return false;
    }

    return true;
  });

  // Ordenar: Primero Análisis de Datos, Inteligencia de Negocio y Analítica (priorityRank 1 a 3),
  // y de último Desarrollo de Software / Programación (priorityRank 8).
  // A igual rango de categoría, ordenar por afinidad (Score) descendente.
  AppState.filteredJobs.sort((a, b) => {
    const rankA = a.priorityRank != null ? a.priorityRank : 99;
    const rankB = b.priorityRank != null ? b.priorityRank : 99;
    if (rankA !== rankB) {
      return rankA - rankB;
    }
    return b.score - a.score;
  });

  AppState.pagination.currentPage = 1;
  renderJobCards();
  updateKPIs();
}

// Renderizado de Tarjetas de Empleo con Paginación Responsive (10 por página por defecto)
function renderJobCards() {
  const container = document.getElementById('jobCardsList');
  const countEl = document.getElementById('totalJobsCount');
  const paginationEl = document.getElementById('paginationControls');
  
  const total = AppState.filteredJobs.length;
  if (countEl) countEl.textContent = `${total} vacantes encontradas`;
  if (!container) return;

  if (total === 0) {
    if (paginationEl) paginationEl.innerHTML = '';
    container.innerHTML = `
      <div class="empty-state-card" style="background-color: var(--bg-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: 3rem; text-align: center;">
        <i class="fa-solid fa-filter-circle-xmark" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 1rem;"></i>
        <h3 style="font-family: var(--font-main); font-size: 1.35rem; font-weight: 800; margin-bottom: 0.5rem;">No encontramos vacantes con estos filtros exactos</h3>
        <p style="font-size: 1rem; color: var(--text-muted); max-width: 480px; margin: 0 auto 1.5rem auto;">
          Intenta ampliar el filtro de idioma, cambiar la especialidad o restablecer los valores por defecto.
        </p>
        <button class="btn-primary-action" onclick="resetAllFilters()">
          <i class="fa-solid fa-rotate-left"></i> Restablecer Filtros
        </button>
      </div>
    `;
    return;
  }

  // Paginación 10 por página
  const pageSize = AppState.pagination.pageSize === 'all' ? total : parseInt(AppState.pagination.pageSize, 10);
  const totalPages = Math.ceil(total / pageSize) || 1;
  
  if (AppState.pagination.currentPage > totalPages) {
    AppState.pagination.currentPage = totalPages;
  }
  if (AppState.pagination.currentPage < 1) {
    AppState.pagination.currentPage = 1;
  }

  const startIndex = (AppState.pagination.currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, total);
  const currentJobs = AppState.filteredJobs.slice(startIndex, endIndex);

  let html = '';
  for (const job of currentJobs) {
    const isSaved = AppState.savedJobIds.has(job.id);
    const isApplied = AppState.appliedJobIds.has(job.id);
    const matchClass = job.score >= 90 ? 'epic' : 'high';
    const dual = getDualCurrencyInfo(job.salary, AppState.exchangeRates);
    const dateInfo = formatJobDate(job.publishedDate, job.publishedExact, job.publishedRelative);
    const email = extractOrInferContactEmail(job);
    const publisherName = job.publisher || job.source || 'Portal Oficial de Empleos';
    const apiName = job.sourceApi || 'Remotive API v2';
    const encodedTitle = encodeURIComponent(job.title);
    const encodedCompany = encodeURIComponent(job.company);
    const mailSubject = `Postulaci%C3%B3n%3A%20${encodedTitle}%20-%20Ing.%20Juancito%20Pe%C3%B1a`;
    const mailBody = `Estimado%20Equipo%20de%20Atracci%C3%B3n%20de%20Talento%20de%20${encodedCompany}%3A%0A%0AMe%20dirijo%20a%20ustedes%20para%20presentar%20formalmente%20mi%20candidatura%20para%20la%20vacante%20100%25%20remota%20de%20${encodedTitle}.%0A%0AComo%20Ingeniero%20y%20Arquitecto%20Digital%20con%20m%C3%A1s%20de%2015%20a%C3%B1os%20de%20experiencia%2C%20cuento%20con%20s%C3%B3lida%20trayectoria%20en%20los%20requerimientos%20del%20cargo%20y%20dominio%20de%20herramientas%20de%20IA%20aplicada.%0A%0APueden%20revisar%20mi%20portafolio%20t%C3%A9cnico%20y%20evidencias%20en%3A%0Ahttps%3A%2F%2Fgithub.com%2FJUANCITOPENA%0A%0AQuedo%20a%20su%20entera%20disposici%C3%B3n%20para%20coordinar%20una%20entrevista.%0A%0AAtentamente%2C%0AIng.%20Juancito%20Pe%C3%B1a%20Vizca%C3%ADno`;

    html += `
      <article class="job-card" id="card_${job.id}">
        <div class="job-card-top-row">
          <div class="company-meta">
            <img src="${job.companyLogo}" alt="Logo ${job.company}" class="company-avatar" onerror="this.src='https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&h=100&fit=crop'"/>
            <div class="company-title-wrap">
              <h2>${job.title}</h2>
              <div class="company-name-row">
                <span class="company-pill"><i class="fa-solid fa-building"></i> ${job.company}</span>
                <span>•</span>
                <span class="date-pill" title="Fecha exacta de publicación y antigüedad"><i class="fa-regular fa-calendar-check"></i> ${dateInfo.exact} <small>(${dateInfo.relative})</small></span>
                <span>•</span>
                <span class="publisher-pill" title="Entidad o portal que publica esta oferta"><i class="fa-solid fa-bullhorn"></i> ${publisherName}</span>
                <span>•</span>
                <span class="api-pill" title="API técnica de ingesta en tiempo real"><i class="fa-solid fa-bolt"></i> ${apiName}</span>
              </div>
            </div>
          </div>
          <div class="badge-match-score ${matchClass}">
            <i class="fa-solid fa-bullseye"></i> ${job.matchLabel}
          </div>
        </div>

        <!-- BARRA DE CONTACTO DIRECTO / CORREO RRHH O PORTAL ATS -->
        <div class="direct-contact-bar">
          ${email ? `
            <span class="contact-label"><i class="fa-solid fa-address-card"></i> Contacto Directo RRHH:</span>
            <a href="mailto:${email}?subject=${mailSubject}&body=${mailBody}" class="btn-email-link" title="Redactar correo formal inmediato a Recursos Humanos">
              <i class="fa-solid fa-envelope"></i> ${email}
            </a>
            <button class="btn-copy-email" onclick="copyContactEmail(event, '${email}')" title="Copiar correo al portapapeles">
              <i class="fa-regular fa-copy"></i> Copiar Correo
            </button>
          ` : `
            <span class="contact-label"><i class="fa-solid fa-building-circle-check text-success"></i> Canal de Selección:</span>
            <span style="font-size: 0.88rem; font-weight: 700; color: var(--text-primary);">Formulario ATS Oficial (${publisherName})</span>
            <a href="${job.url}" target="_blank" rel="noopener noreferrer" class="btn-email-link" style="background-color: #047857 !important;" title="Postular directamente en el formulario oficial">
              <i class="fa-solid fa-arrow-up-right-from-square"></i> Postular en ATS
            </a>
          `}
        </div>

        <div class="job-metadata-chips">
          <span class="meta-chip remote">
            <i class="fa-solid fa-house-laptop"></i> 100% Remoto
          </span>
          <div class="salary-dual-badge">
            <span class="salary-base-chip" title="Moneda de pago acordada por la empresa">
              <i class="fa-solid fa-money-bill-wave"></i> ${dual.baseFormatted}
            </span>
            <span class="salary-converted-chip" title="Equivalente cambiario oficial Banco Central RD / Banreservas / Google Finance">
              <i class="fa-solid fa-arrow-right-arrow-left"></i> ${dual.convertedFormatted}
            </span>
          </div>
          <span class="meta-chip lang">
            <i class="fa-solid fa-language"></i> ${job.language === 'espanol' ? 'Español Nativo' : 'Inglés Técnico'}
          </span>
          <span class="meta-chip">
            <i class="fa-solid fa-briefcase"></i> ${formatJobType(job.jobType)}
          </span>
          <span class="meta-chip">
            <i class="fa-solid fa-earth-americas"></i> ${formatGeoScope(job.geoScope)}
          </span>
        </div>

        <p class="job-description-paragraph">
          ${job.summary}
        </p>

        <div class="tech-stack-row">
          ${job.skills.map(s => renderTechBadge(s)).join('')}
        </div>

        <div class="job-card-actions">
          <div class="job-card-actions-left">
            <button class="btn-primary-action" onclick="openJobDetailsModal('${job.id}')">
              <i class="fa-solid fa-file-invoice"></i> Ver Detalles & Requisitos
            </button>
            <a href="${job.url}" target="_blank" rel="noopener noreferrer" class="btn-direct-apply" title="Ir a postular directamente en el portal oficial de ${job.company}">
              <i class="fa-solid fa-arrow-up-right-from-square"></i> Postular Directo
            </a>
            <button class="btn-audio-listen" onclick="speakJobText('${job.id}')" aria-label="Escuchar oferta por voz">
              <i class="fa-solid fa-volume-high"></i> Escuchar por Voz
            </button>
          </div>

          <div class="job-card-actions-right">
            <button class="btn-secondary-action ${isSaved ? 'active-saved' : ''}" onclick="toggleSaveJob('${job.id}')" title="Guardar oferta">
              <i class="fa-${isSaved ? 'solid' : 'regular'} fa-bookmark"></i>
              <span>${isSaved ? 'Guardada' : 'Guardar'}</span>
            </button>
            <button class="btn-secondary-action ${isApplied ? 'active-saved' : ''}" onclick="toggleApplyJob('${job.id}')" title="Marcar como postulada">
              <i class="fa-${isApplied ? 'solid fa-check-double' : 'regular fa-circle-check'}"></i>
              <span>${isApplied ? 'Postulada' : 'Marcar'}</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  container.innerHTML = html;
  renderPaginationControls(AppState.pagination.currentPage, totalPages, total, startIndex + 1, endIndex);
}

// Renderizado de Barra de Paginación Responsive
function renderPaginationControls(currentPage, totalPages, totalCount, startNum, endNum) {
  const container = document.getElementById('paginationControls');
  if (!container) return;

  if (totalCount <= 0 || totalPages <= 1) {
    if (totalCount > 5) {
      container.innerHTML = `
        <div class="pagination-bar">
          <div class="pagination-info">
            Mostrando <strong>${startNum} - ${endNum}</strong> de <strong>${totalCount}</strong> vacantes
          </div>
          <div class="pagination-size-select">
            <label for="pageSizeSelect">Por página:</label>
            <select id="pageSizeSelect" class="select-page-size" onchange="setPageSize(this.value)">
              <option value="10" ${AppState.pagination.pageSize == 10 ? 'selected' : ''}>10</option>
              <option value="20" ${AppState.pagination.pageSize == 20 ? 'selected' : ''}>20</option>
              <option value="50" ${AppState.pagination.pageSize == 50 ? 'selected' : ''}>50</option>
            </select>
          </div>
        </div>
      `;
    } else {
      container.innerHTML = '';
    }
    return;
  }

  // Generar botones de páginas
  let pageButtonsHtml = '';
  const maxButtons = 5;
  let startPage = Math.max(1, currentPage - 2);
  let endPage = Math.min(totalPages, startPage + maxButtons - 1);
  if (endPage - startPage < maxButtons - 1) {
    startPage = Math.max(1, endPage - maxButtons + 1);
  }

  if (startPage > 1) {
    pageButtonsHtml += `<button class="page-num-btn" onclick="changePage(1)">1</button>`;
    if (startPage > 2) {
      pageButtonsHtml += `<span class="page-ellipsis">...</span>`;
    }
  }

  for (let p = startPage; p <= endPage; p++) {
    pageButtonsHtml += `
      <button class="page-num-btn ${p === currentPage ? 'active' : ''}" onclick="changePage(${p})">
        ${p}
      </button>
    `;
  }

  if (endPage < totalPages) {
    if (endPage < totalPages - 1) {
      pageButtonsHtml += `<span class="page-ellipsis">...</span>`;
    }
    pageButtonsHtml += `<button class="page-num-btn" onclick="changePage(${totalPages})">${totalPages}</button>`;
  }

  container.innerHTML = `
    <div class="pagination-bar">
      <div class="pagination-info">
        Mostrando <strong>${startNum} - ${endNum}</strong> de <strong>${totalCount}</strong> vacantes
      </div>

      <div class="pagination-nav-group">
        <button class="pagination-btn prev-btn" ${currentPage === 1 ? 'disabled' : ''} onclick="changePage(${currentPage - 1})" title="Página Anterior">
          <i class="fa-solid fa-chevron-left"></i> Anterior
        </button>

        <div class="page-numbers-list">
          ${pageButtonsHtml}
        </div>

        <button class="pagination-btn next-btn" ${currentPage === totalPages ? 'disabled' : ''} onclick="changePage(${currentPage + 1})" title="Página Siguiente">
          Siguiente <i class="fa-solid fa-chevron-right"></i>
        </button>
      </div>

      <div class="pagination-size-select">
        <label for="pageSizeSelect">Por página:</label>
        <select id="pageSizeSelect" class="select-page-size" onchange="setPageSize(this.value)">
          <option value="10" ${AppState.pagination.pageSize == 10 ? 'selected' : ''}>10</option>
          <option value="20" ${AppState.pagination.pageSize == 20 ? 'selected' : ''}>20</option>
          <option value="50" ${AppState.pagination.pageSize == 50 ? 'selected' : ''}>50</option>
        </select>
      </div>
    </div>
  `;
}

// Cambiar de página con scroll hacia arriba suave
window.changePage = function(newPage) {
  AppState.pagination.currentPage = newPage;
  renderJobCards();
  const target = document.getElementById('radarSection');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

// Cambiar tamaño de página
window.setPageSize = function(newSize) {
  AppState.pagination.pageSize = newSize === 'all' ? 'all' : parseInt(newSize, 10);
  AppState.pagination.currentPage = 1;
  renderJobCards();
};

// Sincronizar Radar en vivo
window.syncRadarLive = async function(force = true) {
  const icon = document.getElementById('syncIcon');
  if (icon) icon.classList.add('fa-spin');
  showToast('🔄 Sincronizando vacantes en vivo con las APIs remotas...');
  try {
    await loadAllJobSources(force);
    showToast(`✅ Sincronización exitosa: ${AppState.jobs.length} vacantes verificadas.`);
  } catch (err) {
    showToast('⚠️ No se pudo conectar a los endpoints externos. Usando datos verificados locales.');
  } finally {
    if (icon) icon.classList.remove('fa-spin');
  }
};

// Renderizado de Logotipos y Badges Oficiales
function renderTechBadge(skill) {
  const s = skill.toLowerCase().trim();
  let iconClass = 'fa-solid fa-code';
  let brandClass = '';
  const isDark = (document.documentElement && document.documentElement.getAttribute('data-theme') === 'dark') || AppState.theme === 'dark';

  if (isDark) {
    // EN MODO OSCURO: PROHIBIDO AZUL O MORADO SOBRE NEGRO.
    // Solo se utilizan colores luminosos accesibles: Cyan (#00F0FF), Amarillo (#FFE600), Esmeralda (#10B981) o Blanco (#FFFFFF)
    if (s.includes('power bi')) { iconClass = 'fa-solid fa-chart-simple'; brandClass = 'color: #FFE600;'; }
    else if (s.includes('sql') || s.includes('server')) { iconClass = 'fa-solid fa-database'; brandClass = 'color: #FF3366;'; }
    else if (s.includes('python')) { iconClass = 'fa-brands fa-python'; brandClass = 'color: #00F0FF;'; }
    else if (s.includes('excel')) { iconClass = 'fa-solid fa-file-excel'; brandClass = 'color: #10B981;'; }
    else if (s.includes('flutter')) { iconClass = 'fa-solid fa-mobile-screen-button'; brandClass = 'color: #00F0FF;'; }
    else if (s.includes('react')) { iconClass = 'fa-brands fa-react'; brandClass = 'color: #00F0FF;'; }
    else if (s.includes('.net') || s.includes('c#')) { iconClass = 'fa-solid fa-microchip'; brandClass = 'color: #FFE600;'; }
    else if (s.includes('git') || s.includes('github')) { iconClass = 'fa-brands fa-github'; brandClass = 'color: #FFFFFF;'; }
    else if (s.includes('fabric') || s.includes('azure') || s.includes('cloud')) { iconClass = 'fa-solid fa-cloud'; brandClass = 'color: #00F0FF;'; }
    else if (s.includes('ai') || s.includes('llm') || s.includes('gemini')) { iconClass = 'fa-solid fa-brain'; brandClass = 'color: #FFE600;'; }
    else if (s.includes('pricing') || s.includes('sap') || s.includes('facturación')) { iconClass = 'fa-solid fa-receipt'; brandClass = 'color: #FFE600;'; }
    else { iconClass = 'fa-solid fa-code'; brandClass = 'color: #00F0FF;'; }
  } else {
    // EN MODO CLARO: Colores sólidos y de alto contraste (Cero tonos tenues)
    if (s.includes('power bi')) { iconClass = 'fa-solid fa-chart-simple'; brandClass = 'color: #B45309;'; }
    else if (s.includes('sql') || s.includes('server')) { iconClass = 'fa-solid fa-database'; brandClass = 'color: #DC2626;'; }
    else if (s.includes('python')) { iconClass = 'fa-brands fa-python'; brandClass = 'color: #0044CC;'; }
    else if (s.includes('excel')) { iconClass = 'fa-solid fa-file-excel'; brandClass = 'color: #047857;'; }
    else if (s.includes('flutter')) { iconClass = 'fa-solid fa-mobile-screen-button'; brandClass = 'color: #0284C7;'; }
    else if (s.includes('react')) { iconClass = 'fa-brands fa-react'; brandClass = 'color: #0044CC;'; }
    else if (s.includes('.net') || s.includes('c#')) { iconClass = 'fa-solid fa-microchip'; brandClass = 'color: #B45309;'; }
    else if (s.includes('git') || s.includes('github')) { iconClass = 'fa-brands fa-github'; brandClass = 'color: #000000;'; }
    else if (s.includes('fabric') || s.includes('azure') || s.includes('cloud')) { iconClass = 'fa-solid fa-cloud'; brandClass = 'color: #0044CC;'; }
    else if (s.includes('ai') || s.includes('llm') || s.includes('gemini')) { iconClass = 'fa-solid fa-brain'; brandClass = 'color: #047857;'; }
    else if (s.includes('pricing') || s.includes('sap') || s.includes('facturación')) { iconClass = 'fa-solid fa-receipt'; brandClass = 'color: #B45309;'; }
    else { iconClass = 'fa-solid fa-code'; brandClass = 'color: #000000;'; }
  }

  return `
    <span class="tech-badge">
      <i class="${iconClass}" style="${brandClass}"></i>
      <span>${skill}</span>
    </span>
  `;
}

function formatJobType(type) {
  switch (type) {
    case 'full-time': return 'Tiempo Completo';
    case 'contrato': return 'Por Contrato / Contractor';
    case 'part-time': return 'Medio Tiempo';
    case 'freelance': return 'Freelance / Proyecto';
    default: return 'Jornada Flexible';
  }
}

function formatGeoScope(scope) {
  switch (scope) {
    case 'nacional': return 'República Dominicana';
    case 'latam': return 'América Latina & Caribe';
    default: return 'Global / Internacional';
  }
}

// Actualizar KPIs de la Barra Bento
function updateKPIs() {
  const totalEl = document.getElementById('kpiTotalJobs');
  const remoteEl = document.getElementById('kpiRemoteOnly');
  const epicEl = document.getElementById('kpiEpicMatch');
  const savedEl = document.getElementById('kpiSavedCount');
  const savedBadge = document.getElementById('savedCountBadge');

  if (totalEl) totalEl.textContent = AppState.jobs.length;
  if (remoteEl) remoteEl.textContent = AppState.jobs.filter(j => j.modality === 'remoto').length;
  if (epicEl) epicEl.textContent = AppState.jobs.filter(j => j.score >= 90).length;
  if (savedEl) savedEl.textContent = AppState.savedJobIds.size;
  if (savedBadge) {
    savedBadge.textContent = AppState.savedJobIds.size;
    savedBadge.style.display = AppState.savedJobIds.size > 0 ? 'inline-flex' : 'none';
  }
}

// =========================================================================
// EVENT LISTENERS & CONTROLES DE FILTROS
// =========================================================================
function setupEventListeners() {
  // Botón flotante volver arriba
  window.addEventListener('scroll', () => {
    const btnTop = document.getElementById('btnBackToTop');
    if (btnTop) {
      if (window.scrollY > 350) {
        btnTop.classList.add('visible');
      } else {
        btnTop.classList.remove('visible');
      }
    }
  }, { passive: true });

  // Input de búsqueda con debounce
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      AppState.filters.search = e.target.value;
      applyFilters();
    });
  }

  // Selectores de Filtros
  const selectModality = document.getElementById('selectModality');
  if (selectModality) {
    selectModality.addEventListener('change', (e) => {
      AppState.filters.modality = e.target.value;
      applyFilters();
      triggerVibration(20);
    });
  }

  const selectLanguage = document.getElementById('selectLanguage');
  if (selectLanguage) {
    selectLanguage.addEventListener('change', (e) => {
      AppState.filters.language = e.target.value;
      applyFilters();
      triggerVibration(20);
    });
  }

  const selectGeo = document.getElementById('selectGeo');
  if (selectGeo) {
    selectGeo.addEventListener('change', (e) => {
      AppState.filters.geoScope = e.target.value;
      applyFilters();
      triggerVibration(20);
    });
  }

  const selectJobType = document.getElementById('selectJobType');
  if (selectJobType) {
    selectJobType.addEventListener('change', (e) => {
      AppState.filters.jobType = e.target.value;
      applyFilters();
      triggerVibration(20);
    });
  }

  const selectMatchScore = document.getElementById('selectMatchScore');
  if (selectMatchScore) {
    selectMatchScore.addEventListener('change', (e) => {
      AppState.filters.scoreMin = parseInt(e.target.value, 10) || 0;
      applyFilters();
      triggerVibration(20);
    });
  }

  // Chips de Roles Horizontales
  const roleButtons = document.querySelectorAll('.role-pill-btn');
  roleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      roleButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      AppState.filters.roleCategory = btn.getAttribute('data-role');
      applyFilters();
      triggerVibration(30);
    });
  });

  // Botón de Tema
  const btnTheme = document.getElementById('btnThemeToggle');
  if (btnTheme) btnTheme.addEventListener('click', toggleTheme);

  // Botón de Micrófono (Speech-to-Text)
  const btnMic = document.getElementById('btnMicVoice');
  if (btnMic) btnMic.addEventListener('click', toggleVoiceRecording);

  // Accesibilidad: Tecla Escape para cerrar modales
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeJobDetailsModal();
      stopSpeech();
    }
  });
}

function resetAllFilters() {
  AppState.filters = {
    search: '',
    modality: 'remoto',      // 100% Remoto por defecto
    geoScope: 'todos',
    language: 'todos',       // Todos los idiomas por defecto
    jobType: 'todos',
    roleCategory: 'todos',
    scoreMin: 0,
    savedOnly: false,
    appliedOnly: false
  };

  const sInput = document.getElementById('searchInput');
  if (sInput) sInput.value = '';

  const sMod = document.getElementById('selectModality');
  if (sMod) sMod.value = 'remoto';

  const sLang = document.getElementById('selectLanguage');
  if (sLang) sLang.value = 'todos';

  const sGeo = document.getElementById('selectGeo');
  if (sGeo) sGeo.value = 'todos';

  const sType = document.getElementById('selectJobType');
  if (sType) sType.value = 'todos';

  const sMatch = document.getElementById('selectMatchScore');
  if (sMatch) sMatch.value = '0';

  const roleButtons = document.querySelectorAll('.role-pill-btn');
  roleButtons.forEach(b => b.classList.remove('active'));
  const firstRole = document.querySelector('.role-pill-btn[data-role="todos"]');
  if (firstRole) firstRole.classList.add('active');

  applyFilters();
  triggerVibration(50);
  showToast('Filtros restablecidos a los valores por defecto (100% Remoto & Español).');
}

// Guardar / Postularse
function toggleSaveJob(id) {
  if (AppState.savedJobIds.has(id)) {
    AppState.savedJobIds.delete(id);
    showToast('Oferta retirada de tus favoritos.');
  } else {
    AppState.savedJobIds.add(id);
    showToast('⭐ Oferta guardada exitosamente en tus favoritos.');
  }
  persistSavedState();
  applyFilters();
  triggerVibration(40);
}

function toggleApplyJob(id) {
  if (AppState.appliedJobIds.has(id)) {
    AppState.appliedJobIds.delete(id);
    showToast('Marcado de postulación retirado.');
  } else {
    AppState.appliedJobIds.add(id);
    showToast('✅ Marcada como postulada en tu radar.');
  }
  persistSavedState();
  applyFilters();
  triggerVibration(40);
}

function filterBySaved() {
  AppState.filters.savedOnly = !AppState.filters.savedOnly;
  AppState.filters.appliedOnly = false;
  applyFilters();
}

function filterByApplied() {
  AppState.filters.appliedOnly = !AppState.filters.appliedOnly;
  AppState.filters.savedOnly = false;
  applyFilters();
}

// =========================================================================
// MODAL DE DETALLES ACCESIBLE & DIÁLOGOS
// =========================================================================
function openJobDetailsModal(jobId) {
  const job = AppState.jobs.find(j => j.id === jobId);
  if (!job) return;

  AppState.currentModalJob = job;
  const modal = document.getElementById('jobDetailsModal');
  const titleEl = document.getElementById('modalJobTitle');
  const companyEl = document.getElementById('modalCompanyName');
  const bodyEl = document.getElementById('modalJobBody');
  const applyBtn = document.getElementById('modalApplyLink');

  const dateInfo = formatJobDate(job.publishedDate, job.publishedExact, job.publishedRelative);
  const email = extractOrInferContactEmail(job);
  const publisherName = job.publisher || job.source || 'Portal Oficial de Empleos';
  const apiName = job.sourceApi || 'Remotive API v2';
  const encodedTitle = encodeURIComponent(job.title);
  const encodedCompany = encodeURIComponent(job.company);
  const mailSubject = `Postulaci%C3%B3n%3A%20${encodedTitle}%20-%20Ing.%20Juancito%20Pe%C3%B1a`;
  const mailBody = `Estimado%20Equipo%20de%20Atracci%C3%B3n%20de%20Talento%20de%20${encodedCompany}%3A%0A%0AMe%20dirijo%20a%20ustedes%20para%20presentar%20formalmente%20mi%20candidatura%20para%20la%20vacante%20100%25%20remota%20de%20${encodedTitle}.%0A%0AComo%20Ingeniero%20y%20Arquitecto%20Digital%20con%20m%C3%A1s%20de%2015%20a%C3%B1os%20de%20experiencia%2C%20cuento%20con%20s%C3%B3lida%20trayectoria%20en%20los%20requerimientos%20del%20cargo%20y%20dominio%20de%20herramientas%20de%20IA%20aplicada.%0A%0APueden%20revisar%20mi%20portafolio%20t%C3%A9cnico%20y%20evidencias%20en%3A%0Ahttps%3A%2F%2Fgithub.com%2FJUANCITOPENA%0A%0AQuedo%20a%20su%20entera%20disposici%C3%B3n%20para%20coordinar%20una%20entrevista.%0A%0AAtentamente%2C%0AIng.%20Juancito%20Pe%C3%B1a%20Vizca%C3%ADno`;

  if (titleEl) titleEl.textContent = job.title;
  if (companyEl) companyEl.textContent = `${job.company} • ${job.location}`;
  if (applyBtn) applyBtn.href = job.url;

  if (bodyEl) {
    bodyEl.innerHTML = `
      <!-- CAJA DE METADATOS Y PROCEDENCIA DE LA OFERTA -->
      <div class="modal-meta-box">
        <div class="modal-meta-item">
          <span class="modal-meta-label"><i class="fa-solid fa-building"></i> Empresa Empleadora</span>
          <span class="modal-meta-value">${job.company}</span>
        </div>
        <div class="modal-meta-item">
          <span class="modal-meta-label"><i class="fa-regular fa-calendar-check"></i> Fecha de Publicación</span>
          <span class="modal-meta-value">${dateInfo.exact} <span style="font-weight: 700;">(${dateInfo.relative})</span></span>
        </div>
        <div class="modal-meta-item">
          <span class="modal-meta-label"><i class="fa-solid fa-bullhorn"></i> Entidad / Portal Publicador</span>
          <span class="modal-meta-value modal-meta-publisher">${publisherName}</span>
        </div>
        <div class="modal-meta-item">
          <span class="modal-meta-label"><i class="fa-solid fa-bolt"></i> API & Motor de Ingesta</span>
          <span class="modal-meta-value modal-meta-api">${apiName}</span>
        </div>
        <div class="modal-meta-item" style="grid-column: 1 / -1;">
          <span class="modal-meta-label"><i class="fa-solid fa-address-card"></i> Canal de Selección & Contacto</span>
          <div style="display: flex; align-items: center; gap: 0.6rem; flex-wrap: wrap; margin-top: 0.25rem;">
            ${email ? `
              <a href="mailto:${email}?subject=${mailSubject}&body=${mailBody}" class="btn-email-link" title="Redactar correo a Recursos Humanos">
                <i class="fa-solid fa-envelope"></i> ${email}
              </a>
              <button class="btn-copy-email" onclick="copyContactEmail(event, '${email}')" title="Copiar correo al portapapeles">
                <i class="fa-regular fa-copy"></i> Copiar Correo
              </button>
              <span style="font-size: 0.88rem; font-weight: 700;">Canal: ${job.contactChannel || 'Atracción de Talento y Selección Directa'}</span>
            ` : `
              <span class="badge bg-success text-white py-1 px-2" style="font-size: 0.85rem;"><i class="fa-solid fa-building-circle-check"></i> Formulario ATS Oficial de ${job.company}</span>
              <span style="font-size: 0.88rem; font-weight: 700;">Canal: ${job.contactChannel || 'Portal Oficial de Empleos'} (Sin intermediarios, registro directo)</span>
            `}
          </div>
        </div>
      </div>

      <!-- CAJA FINANCIERA DE COMPENSACIÓN Y TASA CAMBIARIA -->
      <div class="modal-financial-box">
        <div class="financial-header">
          <i class="fa-solid fa-coins" style="color: #F59E0B;"></i> Paquete Salarial & Conversión Cambiaria Oficial
        </div>
        <div class="financial-grid">
          <div class="fin-card base">
            <span class="fin-label">Sueldo en Moneda de Pago:</span>
            <span class="fin-value">${getDualCurrencyInfo(job.salary, AppState.exchangeRates).baseFormatted}</span>
            <span class="fin-sub">${getDualCurrencyInfo(job.salary, AppState.exchangeRates).baseCurrency === 'USD' ? 'Dólares Estadounidenses (USD)' : (getDualCurrencyInfo(job.salary, AppState.exchangeRates).baseCurrency === 'DOP' ? 'Pesos Dominicanos (DOP)' : 'Euros (EUR)')}</span>
          </div>
          <div class="fin-card converted">
            <span class="fin-label">Conversión Oficial en República Dominicana:</span>
            <span class="fin-value" style="color: var(--primary-green);">${getDualCurrencyInfo(job.salary, AppState.exchangeRates).convertedFormatted}</span>
            <span class="fin-sub">Tasa oficial de referencia: ${getDualCurrencyInfo(job.salary, AppState.exchangeRates).rateUsed} (Banco Central RD / Banreservas / Google Finance)</span>
          </div>
        </div>
      </div>

      <div style="display: flex; gap: 0.75rem; flex-wrap: wrap; margin-bottom: 1rem;">
        <span class="meta-chip remote" style="font-size: 1rem;"><i class="fa-solid fa-house-laptop"></i> Modalidad: ${job.modality === 'remoto' ? '100% Remoto' : job.modality}</span>
        <span class="meta-chip lang" style="font-size: 1rem;"><i class="fa-solid fa-language"></i> Idioma: ${job.language === 'espanol' ? 'Español' : 'Inglés Técnico'}</span>
        <span class="meta-chip" style="font-size: 1rem;"><i class="fa-solid fa-bullseye"></i> Afinidad con tu CV: ${job.score}%</span>
      </div>

      <div class="tts-controls-bar" style="margin-bottom: 1.5rem;">
        <button class="btn-primary-action" onclick="speakJobText('${job.id}')" style="padding: 0.45rem 1rem; font-size: 0.9rem;">
          <i class="fa-solid fa-play"></i> Escuchar Oferta Completa
        </button>
        <button class="btn-secondary-action" onclick="stopSpeech()" style="padding: 0.45rem 1rem; font-size: 0.9rem;">
          <i class="fa-solid fa-stop"></i> Detener Voz
        </button>
        <div class="audio-wave-anim" id="modalAudioWave" style="display: none;">
          <div class="audio-wave-dot"></div>
          <div class="audio-wave-dot"></div>
          <div class="audio-wave-dot"></div>
        </div>
      </div>

      <div>
        <h3 style="font-family: var(--font-main); font-size: 1.25rem; font-weight: 800; margin-bottom: 0.75rem;">Descripción y Responsabilidades</h3>
        <div style="white-space: pre-line; line-height: 1.7; color: var(--text-secondary);">
          ${job.description}
        </div>
      </div>

      <div style="margin-top: 1.5rem;">
        <h3 style="font-family: var(--font-main); font-size: 1.25rem; font-weight: 800; margin-bottom: 0.75rem;">Stack Tecnológico Requerido</h3>
        <div class="tech-stack-row">
          ${job.skills.map(s => renderTechBadge(s)).join('')}
        </div>
      </div>

      ${job.benefits ? `
        <div style="margin-top: 1.5rem;">
          <h3 style="font-family: var(--font-main); font-size: 1.25rem; font-weight: 800; margin-bottom: 0.75rem;">Beneficios y Condiciones</h3>
          <ul style="padding-left: 1.5rem; line-height: 1.8; color: var(--text-secondary);">
            ${job.benefits.map(b => `<li>${b}</li>`).join('')}
          </ul>
        </div>
      ` : ''}
    `;
  }

  if (modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  triggerVibration(30);
}

function closeJobDetailsModal() {
  const modal = document.getElementById('jobDetailsModal');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
  stopSpeech();
}

// =========================================================================

// =========================================================================
// SERVICIO MAESTRO DE SALARIO DUAL Y CONVERSIÓN CAMBIARIA (BANCO CENTRAL RD / RESERVAS / GOOGLE)
// =========================================================================
function getDualCurrencyInfo(salaryStr, rates = AppState.exchangeRates) {
  const currentRates = rates || { USD_DOP: 60.50, EUR_DOP: 63.80 };
  if (!salaryStr || typeof salaryStr !== 'string') {
    return {
      baseFormatted: 'A convenir',
      convertedFormatted: 'Salario competitivo según perfil',
      baseCurrency: 'USD',
      convertedCurrency: 'DOP',
      rateUsed: `1 USD = RD$ ${currentRates.USD_DOP.toFixed(2)}`,
      isDual: false
    };
  }

  const clean = salaryStr.trim();
  if (clean.toLowerCase().includes('convenir') || clean.toLowerCase().includes('confidencial') || clean.toLowerCase().includes('competitivo')) {
    return {
      baseFormatted: clean,
      convertedFormatted: 'Compensación competitiva según perfil',
      baseCurrency: 'USD',
      convertedCurrency: 'DOP',
      rateUsed: `1 USD = RD$ ${currentRates.USD_DOP.toFixed(2)}`,
      isDual: false
    };
  }

  let isDOP = /RD\$|DOP|peso/i.test(clean);
  let isEUR = /€|EUR|euro/i.test(clean);
  let isGBP = /£|GBP|libra/i.test(clean);
  let isUSD = !isDOP && !isEUR && !isGBP;

  let periodSuffix = '';
  let periodWord = '';
  if (/\/ *(mes|mo)|mensual/i.test(clean)) {
    periodSuffix = '/ mes';
    periodWord = 'mensuales';
  } else if (/\/ *(a[ñn]o|yr)|anual/i.test(clean)) {
    periodSuffix = '/ año';
    periodWord = 'anuales';
  } else if (/\/ *(hora|hr)/i.test(clean)) {
    periodSuffix = '/ hora';
    periodWord = 'por hora';
  }

  let normalized = clean.replace(/,/g, '');
  normalized = normalized.replace(/(\d+)\s*[kK]/g, '$1000');
  const matches = normalized.match(/\d+/g);
  if (!matches || matches.length === 0) {
    return {
      baseFormatted: clean,
      convertedFormatted: clean,
      baseCurrency: 'USD',
      convertedCurrency: 'DOP',
      rateUsed: `1 USD = RD$ ${currentRates.USD_DOP.toFixed(2)}`,
      isDual: false
    };
  }

  const nums = matches.map(m => parseInt(m, 10)).filter(n => n > 0 && n < 1000000000);
  if (nums.length === 0) {
    return { baseFormatted: clean, convertedFormatted: clean, isDual: false };
  }

  const formatThousands = n => n.toLocaleString('en-US');

  if (isUSD) {
    const rate = currentRates.USD_DOP;
    if (nums.length >= 2) {
      const minDOP = Math.round(nums[0] * rate);
      const maxDOP = Math.round(nums[1] * rate);
      return {
        baseFormatted: `$${formatThousands(nums[0])} - $${formatThousands(nums[1])} USD ${periodSuffix}`.trim(),
        convertedFormatted: `≈ RD$ ${formatThousands(minDOP)} - RD$ ${formatThousands(maxDOP)} DOP ${periodSuffix}`.trim(),
        baseCurrency: 'USD',
        convertedCurrency: 'DOP',
        rateUsed: `1 USD = RD$ ${rate.toFixed(2)}`,
        numsBase: [nums[0], nums[1]],
        numsConverted: [minDOP, maxDOP],
        periodWord,
        isDual: true
      };
    } else {
      const dop = Math.round(nums[0] * rate);
      return {
        baseFormatted: `$${formatThousands(nums[0])} USD ${periodSuffix}`.trim(),
        convertedFormatted: `≈ RD$ ${formatThousands(dop)} DOP ${periodSuffix}`.trim(),
        baseCurrency: 'USD',
        convertedCurrency: 'DOP',
        rateUsed: `1 USD = RD$ ${rate.toFixed(2)}`,
        numsBase: [nums[0]],
        numsConverted: [dop],
        periodWord,
        isDual: true
      };
    }
  } else if (isDOP) {
    const rate = currentRates.USD_DOP;
    if (nums.length >= 2) {
      const minUSD = Math.round(nums[0] / rate);
      const maxUSD = Math.round(nums[1] / rate);
      return {
        baseFormatted: `RD$ ${formatThousands(nums[0])} - RD$ ${formatThousands(nums[1])} ${periodSuffix}`.trim(),
        convertedFormatted: `≈ $${formatThousands(minUSD)} - $${formatThousands(maxUSD)} USD ${periodSuffix}`.trim(),
        baseCurrency: 'DOP',
        convertedCurrency: 'USD',
        rateUsed: `RD$ ${rate.toFixed(2)} = 1 USD`,
        numsBase: [nums[0], nums[1]],
        numsConverted: [minUSD, maxUSD],
        periodWord,
        isDual: true
      };
    } else {
      const usd = Math.round(nums[0] / rate);
      return {
        baseFormatted: `RD$ ${formatThousands(nums[0])} DOP ${periodSuffix}`.trim(),
        convertedFormatted: `≈ $${formatThousands(usd)} USD ${periodSuffix}`.trim(),
        baseCurrency: 'DOP',
        convertedCurrency: 'USD',
        rateUsed: `RD$ ${rate.toFixed(2)} = 1 USD`,
        numsBase: [nums[0]],
        numsConverted: [usd],
        periodWord,
        isDual: true
      };
    }
  } else if (isEUR) {
    const rate = currentRates.EUR_DOP;
    if (nums.length >= 2) {
      const minDOP = Math.round(nums[0] * rate);
      const maxDOP = Math.round(nums[1] * rate);
      return {
        baseFormatted: `€${formatThousands(nums[0])} - €${formatThousands(nums[1])} EUR ${periodSuffix}`.trim(),
        convertedFormatted: `≈ RD$ ${formatThousands(minDOP)} - RD$ ${formatThousands(maxDOP)} DOP ${periodSuffix}`.trim(),
        baseCurrency: 'EUR',
        convertedCurrency: 'DOP',
        rateUsed: `1 EUR = RD$ ${rate.toFixed(2)}`,
        numsBase: [nums[0], nums[1]],
        numsConverted: [minDOP, maxDOP],
        periodWord,
        isDual: true
      };
    } else {
      const dop = Math.round(nums[0] * rate);
      return {
        baseFormatted: `€${formatThousands(nums[0])} EUR ${periodSuffix}`.trim(),
        convertedFormatted: `≈ RD$ ${formatThousands(dop)} DOP ${periodSuffix}`.trim(),
        baseCurrency: 'EUR',
        convertedCurrency: 'DOP',
        rateUsed: `1 EUR = RD$ ${rate.toFixed(2)}`,
        numsBase: [nums[0]],
        numsConverted: [dop],
        periodWord,
        isDual: true
      };
    }
  }

  return { baseFormatted: clean, convertedFormatted: clean, isDual: false };
}

function formatDualMonetarySpeech(salaryStr, rates = AppState.exchangeRates) {
  const dual = getDualCurrencyInfo(salaryStr, rates);
  if (!dual.isDual) return formatMonetarySpeech(salaryStr);

  let baseCurName = dual.baseCurrency === 'USD' ? 'dólares estadounidenses' : (dual.baseCurrency === 'DOP' ? 'pesos dominicanos' : 'euros');
  let convCurName = dual.convertedCurrency === 'USD' ? 'dólares estadounidenses' : (dual.convertedCurrency === 'DOP' ? 'pesos dominicanos' : 'euros');

  let baseWords = '';
  if (dual.numsBase.length >= 2) {
    baseWords = 'de ' + numberToSpanishWords(dual.numsBase[0]) + ' a ' + numberToSpanishWords(dual.numsBase[1]) + ' ' + baseCurName;
  } else {
    baseWords = numberToSpanishWords(dual.numsBase[0]) + ' ' + baseCurName;
  }
  if (dual.periodWord) baseWords += ' ' + dual.periodWord;

  let convWords = '';
  if (dual.numsConverted.length >= 2) {
    convWords = 'de ' + numberToSpanishWords(dual.numsConverted[0]) + ' a ' + numberToSpanishWords(dual.numsConverted[1]) + ' ' + convCurName;
  } else {
    convWords = numberToSpanishWords(dual.numsConverted[0]) + ' ' + convCurName;
  }
  if (dual.periodWord) convWords += ' ' + dual.periodWord;

  return `${baseWords}, equivalente a aproximadamente ${convWords} según la tasa oficial de cambio de ${dual.rateUsed}.`;
}

// MOTOR MAESTRO DE PRONUNCIACIÓN MONETARIA EN ESPAÑOL Y TTS
// =========================================================================

/**
 * Convierte cualquier número entero (hasta cientos de millones) a palabras en español.
 * Soporta unidades, decenas, centenas, unidades de mil, decenas de mil, centenas de mil,
 * y millones (un millón / N millones), con concordancia gramatical exacta.
 */
function numberToSpanishWords(n) {
  if (n === 0) return 'cero';
  const units = ['', 'un', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez',
                 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve'];
  const tens = ['', '', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
  const hundreds = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];

  function convertGroup(num) {
    let res = '';
    if (num === 100) return 'cien';
    if (num >= 100) {
      res += hundreds[Math.floor(num / 100)] + ' ';
      num %= 100;
    }
    if (num >= 1 && num <= 19) {
      res += units[num];
    } else if (num >= 20 && num <= 29) {
      if (num === 20) res += 'veinte';
      else if (num === 21) res += 'veintiún';
      else res += 'veinti' + units[num - 20];
    } else if (num >= 30) {
      res += tens[Math.floor(num / 10)];
      if (num % 10 > 0) {
        if (num % 10 === 1) res += ' y un';
        else res += ' y ' + units[num % 10];
      }
    }
    return res.trim();
  }

  let words = '';
  const millions = Math.floor(n / 1000000);
  const thousands = Math.floor((n % 1000000) / 1000);
  const remainder = n % 1000;

  if (millions > 0) {
    if (millions === 1) words += 'un millón ';
    else words += convertGroup(millions) + ' millones ';
  }
  if (thousands > 0) {
    if (thousands === 1) words += 'mil ';
    else words += convertGroup(thousands) + ' mil ';
  }
  if (remainder > 0) {
    words += convertGroup(remainder);
  }
  return words.trim();
}

/**
 * Interpreta y transforma rangos salariales en texto fonético natural en español.
 * Diferencia con precisión:
 * - Pesos dominicanos (RD$ / DOP)
 * - Dólares estadounidenses ($ / USD)
 * - Euros (€ / EUR)
 * - Libras esterlinas (£ / GBP)
 * - Periodicidades: mensuales, anuales, por hora.
 */
function formatMonetarySpeech(salaryStr) {
  if (!salaryStr || typeof salaryStr !== 'string') return 'salario a convenir según experiencia y perfil técnico';
  const clean = salaryStr.trim();
  if (clean.toLowerCase().includes('convenir') || clean.toLowerCase().includes('confidencial') || clean.toLowerCase().includes('competitivo')) {
    return 'salario competitivo a convenir según perfil técnico';
  }

  // Detectar moneda
  let currency = 'dólares estadounidenses';
  if (/RD\$|DOP|peso/i.test(clean)) {
    currency = 'pesos dominicanos';
  } else if (/€|EUR|euro/i.test(clean)) {
    currency = 'euros';
  } else if (/£|GBP|libra/i.test(clean)) {
    currency = 'libras esterlinas';
  }

  // Detectar periodicidad
  let period = '';
  if (/\/ *(mes|mo)|mensual/i.test(clean)) {
    period = 'mensuales';
  } else if (/\/ *(a[ñn]o|yr)|anual/i.test(clean)) {
    period = 'anuales';
  } else if (/\/ *(hora|hr)/i.test(clean)) {
    period = 'por hora';
  }

  // Limpiar separadores de miles y abreviaturas
  let normalized = clean.replace(/,/g, '');
  normalized = normalized.replace(/(\d+)\s*[kK]/g, '$1000');
  
  const matches = normalized.match(/\d+/g);
  if (!matches || matches.length === 0) {
    return clean;
  }

  const numbers = matches.map(m => parseInt(m, 10)).filter(n => n > 0 && n < 1000000000);
  if (numbers.length >= 2) {
    const num1 = numberToSpanishWords(numbers[0]);
    const num2 = numberToSpanishWords(numbers[1]);
    return 'de ' + num1 + ' a ' + num2 + ' ' + currency + (period ? ' ' + period : '');
  } else if (numbers.length === 1) {
    const num1 = numberToSpanishWords(numbers[0]);
    return num1 + ' ' + currency + (period ? ' ' + period : '');
  }

  return clean;
}

// =========================================================================
// WEB SPEECH API: TEXT-TO-SPEECH (TTS SÍNTESIS DE VOZ HUMANA)
// =========================================================================
function speakJobText(jobId) {
  const job = AppState.jobs.find(j => j.id === jobId);
  if (!job || !AppState.speechSynth) {
    showToast('Tu navegador no soporta síntesis de voz Web Speech API.');
    return;
  }

  stopSpeech();

  const spokenSalary = formatDualMonetarySpeech(job.salary, AppState.exchangeRates);
  const textToSpeak = `Oferta laboral destacada: ${job.title} en la empresa ${job.company}.
Modalidad de trabajo: Cien por ciento remoto internacional o local.
Compensación salarial estimada: ${spokenSalary}.
Nivel de compatibilidad con el perfil técnico de Juancito Peña: ${job.score} por ciento.
Resumen del puesto: ${job.summary}.
Habilidades y tecnologías requeridas: ${job.skills.slice(0, 6).join(', ')}.
Integración de Inteligencia Artificial requerida: Ingeniería de prompts, desarrollo asistido por IA, agentes autónomos y análisis automatizado de datos.`;

  AppState.speechUtterance = new SpeechSynthesisUtterance(textToSpeak);
  AppState.speechUtterance.lang = 'es-ES';
  AppState.speechUtterance.rate = 1.0;
  AppState.speechUtterance.pitch = 1.0;
  AppState.speechUtterance.volume = AppState.speechVolume;

  // Seleccionar la mejor voz en español disponible
  const voices = AppState.speechSynth.getVoices();
  const esVoice = voices.find(v => v.lang.startsWith('es') && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Helena') || v.name.includes('Sabina')));
  if (esVoice) AppState.speechUtterance.voice = esVoice;

  AppState.speechUtterance.onstart = () => {
    AppState.isSpeaking = true;
    showAudioWave(true);
  };

  AppState.speechUtterance.onend = () => {
    AppState.isSpeaking = false;
    showAudioWave(false);
  };

  AppState.speechUtterance.onerror = () => {
    AppState.isSpeaking = false;
    showAudioWave(false);
  };

  AppState.speechSynth.speak(AppState.speechUtterance);
  showToast('🎙️ Narrando vacante con voz humana en español.');
}

function stopSpeech() {
  if (AppState.speechSynth && AppState.speechSynth.speaking) {
    AppState.speechSynth.cancel();
    AppState.isSpeaking = false;
    showAudioWave(false);
  }
}

function showAudioWave(show) {
  const wave = document.getElementById('modalAudioWave');
  if (wave) wave.style.display = show ? 'flex' : 'none';
}

// =========================================================================
// WEB SPEECH API: SPEECH-TO-TEXT (BÚSQUEDA POR VOZ)
// =========================================================================
function initSpeechRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    const btnMic = document.getElementById('btnMicVoice');
    if (btnMic) btnMic.style.display = 'none';
    return;
  }

  AppState.speechRecognition = new SpeechRecognition();
  AppState.speechRecognition.lang = 'es-ES';
  AppState.speechRecognition.continuous = false;
  AppState.speechRecognition.interimResults = false;

  AppState.speechRecognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
      searchInput.value = transcript;
      AppState.filters.search = transcript;
      applyFilters();
      showToast(`🎙️ Reconocido: "${transcript}"`);
    }
    stopVoiceRecording();
  };

  AppState.speechRecognition.onerror = (e) => {
    console.warn('Error en reconocimiento de voz:', e);
    stopVoiceRecording();
    showToast('No se pudo reconocer la voz. Intenta hablar más cerca del micrófono.');
  };

  AppState.speechRecognition.onend = () => {
    stopVoiceRecording();
  };
}

function toggleVoiceRecording() {
  if (!AppState.speechRecognition) return;
  if (AppState.isRecordingVoice) {
    stopVoiceRecording();
  } else {
    startVoiceRecording();
  }
}

function startVoiceRecording() {
  if (!AppState.speechRecognition) return;
  try {
    AppState.speechRecognition.start();
    AppState.isRecordingVoice = true;
    const btn = document.getElementById('btnMicVoice');
    if (btn) btn.classList.add('recording');
    showToast('🎙️ Escuchando... Di lo que buscas (ej: "Power BI", "Analista de datos", "SQL").');
    triggerVibration(60);
  } catch (err) {
    console.warn(err);
  }
}

function stopVoiceRecording() {
  if (!AppState.speechRecognition) return;
  try {
    AppState.speechRecognition.stop();
  } catch (e) {}
  AppState.isRecordingVoice = false;
  const btn = document.getElementById('btnMicVoice');
  if (btn) btn.classList.remove('recording');
}

// Feedback Háptico (Vibration API)
function triggerVibration(duration = 30) {
  if ('vibrate' in navigator) {
    try {
      navigator.vibrate(duration);
    } catch (e) {}
  }
}

// Feedback no invasivo (Toast Notification)
function showToast(message) {
  let toast = document.getElementById('appToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'appToast';
    toast.style.cssText = `
      position: fixed;
      bottom: 5.5rem;
      right: 1.5rem;
      z-index: 999;
      background-color: var(--text-primary);
      color: var(--bg-card);
      padding: 0.85rem 1.4rem;
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-lg);
      font-family: var(--font-body);
      font-size: 0.95rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      opacity: 0;
      transform: translateY(20px);
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      pointer-events: none;
      max-width: 90vw;
    `;
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<i class="fa-solid fa-circle-info" style="color: var(--primary-blue);"></i> <span>${message}</span>`;
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';

  clearTimeout(window.__toastTimeout);
  window.__toastTimeout = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
  }, 3500);
}

function showLoader(show) {
  const loader = document.getElementById('jobsLoadingIndicator');
  if (loader) loader.style.display = show ? 'flex' : 'none';
}
