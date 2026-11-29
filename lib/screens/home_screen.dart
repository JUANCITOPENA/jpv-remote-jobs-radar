import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';
import '../theme/neo_anime_theme.dart';
import '../models/job_model.dart';
import '../services/job_service.dart';
import '../widgets/neo_widgets.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  final JobService _service = JobService();
  bool _isLoading = true;
  int _activeTabIndex = 0; // 0: Radar, 1: Noticias, 2: Perfil JPV, 3: Guardados
  String _selectedFilter = 'TODOS';
  String _searchQuery = '';
  final TextEditingController _searchController = TextEditingController();

  JobOffer? _pushAlertJob;

  @override
  void initState() {
    super.initState();
    _loadData();
  }

  Future<void> _loadData() async {
    await _service.init();
    setState(() => _isLoading = false);
  }

  Future<void> _launchURL(String urlString) async {
    if (urlString.isEmpty) return;
    final Uri uri = Uri.parse(urlString);
    try {
      await launchUrl(uri, mode: LaunchMode.externalApplication);
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            backgroundColor: NeoAnimeTheme.blackInk,
            content: Text('No se pudo abrir el enlace: $urlString'),
          ),
        );
      }
    }
  }

  void _triggerSimulatedPush() {
    final tierSJobs = _service.jobs.where((j) => j.tier == 'TIER_S').toList();
    if (tierSJobs.isNotEmpty) {
      setState(() => _pushAlertJob = tierSJobs.first);
      Future.delayed(const Duration(seconds: 7), () {
        if (mounted && _pushAlertJob != null) {
          setState(() => _pushAlertJob = null);
        }
      });
    }
  }

  List<JobOffer> get _filteredJobs {
    return _service.jobs.where((job) {
      final matchesSearch = _searchQuery.isEmpty ||
          job.title.toLowerCase().contains(_searchQuery.toLowerCase()) ||
          job.company.toLowerCase().contains(_searchQuery.toLowerCase()) ||
          job.matchedSkills.any((s) => s.toLowerCase().contains(_searchQuery.toLowerCase()));

      if (!matchesSearch) return false;

      if (_selectedFilter == 'TODOS') return true;
      if (_selectedFilter == 'TIER_S') return job.tier == 'TIER_S';
      if (_selectedFilter == 'ANALISTA_DATOS') {
        return job.categories.contains('ANALISTA_DATOS');
      }
      if (_selectedFilter == 'ANALISTA_COMERCIAL') {
        return job.categories.contains('ANALISTA_COMERCIAL');
      }
      if (_selectedFilter == 'INGENIERO_DATOS') {
        return job.categories.contains('INGENIERO_DATOS');
      }
      if (_selectedFilter == 'DESARROLLADOR') {
        return job.categories.contains('DESARROLLADOR');
      }
      return true;
    }).toList();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: NeoAnimeTheme.bgCanvasLight,
      body: SafeArea(
        child: _isLoading
            ? const Center(
                child: CircularProgressIndicator(
                  color: NeoAnimeTheme.akatsukiRed,
                  strokeWidth: 4,
                ),
              )
            : Column(
                children: [
                  _buildHeader(),
                  if (_pushAlertJob != null) _buildPushAlertBanner(_pushAlertJob!),
                  _buildBentoTabBar(),
                  Expanded(
                    child: IndexedStack(
                      index: _activeTabIndex,
                      children: [
                        _buildRadarTab(),
                        _buildNewsTab(),
                        _buildProfileTab(),
                        _buildSavedTab(),
                      ],
                    ),
                  ),
                ],
              ),
      ),
    );
  }

  Widget _buildHeader() {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
      decoration: const BoxDecoration(
        color: NeoAnimeTheme.whitePaper,
        border: Border(
          bottom: BorderSide(
            color: NeoAnimeTheme.blackInk,
            width: NeoAnimeTheme.borderWidth,
          ),
        ),
      ),
      child: Row(
        children: [
          Container(
            padding: const EdgeInsets.all(6),
            decoration: BoxDecoration(
              color: NeoAnimeTheme.akatsukiRed,
              border: Border.all(
                color: NeoAnimeTheme.blackInk,
                width: NeoAnimeTheme.borderThin,
              ),
              boxShadow: NeoAnimeTheme.hardShadowSm,
            ),
            child: const Icon(Icons.radar_rounded, color: Colors.white, size: 28),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Text(
                      'JPV CAREER RADAR',
                      style: NeoAnimeTheme.headerTitle.copyWith(fontSize: 22),
                    ),
                    const SizedBox(width: 8),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                      decoration: BoxDecoration(
                        color: NeoAnimeTheme.radarGreen,
                        border: Border.all(color: NeoAnimeTheme.blackInk, width: 1.8),
                        boxShadow: const [
                          BoxShadow(
                            color: NeoAnimeTheme.blackInk,
                            offset: Offset(1.5, 1.5),
                            blurRadius: 0,
                          ),
                        ],
                      ),
                      child: const Text(
                        '100% REMOTO EXCLUSIVO',
                        style: TextStyle(
                          color: NeoAnimeTheme.blackInk,
                          fontWeight: FontWeight.w900,
                          fontSize: 11,
                          letterSpacing: 0.3,
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 3),
                Text(
                  'ANALISTA DE DATOS • COMERCIAL / BI • INGENIERO DE DATOS • DESARROLLO',
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                    color: Color(0xFF475569),
                    fontSize: 12.5,
                    fontWeight: FontWeight.w800,
                  ),
                ),
              ],
            ),
          ),
          NeoButton(
            backgroundColor: NeoAnimeTheme.mechYellow,
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
            shadowOffset: 3.0,
            onPressed: _triggerSimulatedPush,
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: const [
                Icon(Icons.notifications_active, size: 20, color: NeoAnimeTheme.blackInk),
                SizedBox(width: 6),
                Text(
                  'TEST PUSH',
                  style: TextStyle(
                    fontWeight: FontWeight.w900,
                    fontSize: 13,
                    color: NeoAnimeTheme.blackInk,
                    letterSpacing: 0.3,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildPushAlertBanner(JobOffer job) {
    return AnimatedContainer(
      duration: const Duration(milliseconds: 300),
      margin: const EdgeInsets.all(12),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: NeoAnimeTheme.akatsukiRed,
        border: Border.all(color: NeoAnimeTheme.blackInk, width: 2.8),
        boxShadow: NeoAnimeTheme.hardShadowLg,
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              const Icon(Icons.notification_important, color: Colors.white, size: 26),
              const SizedBox(width: 10),
              const Expanded(
                child: Text(
                  '📲 ALERTA PUSH AL MÓVIL (TIER S ENCONTRADO)',
                  style: TextStyle(
                    color: Colors.white,
                    fontWeight: FontWeight.w900,
                    fontSize: 15,
                    letterSpacing: 0.5,
                  ),
                ),
              ),
              IconButton(
                padding: EdgeInsets.zero,
                constraints: const BoxConstraints(),
                icon: const Icon(Icons.close, color: Colors.white, size: 22),
                onPressed: () => setState(() => _pushAlertJob = null),
              ),
            ],
          ),
          const SizedBox(height: 8),
          Text(
            '${job.company}: ${job.title} (${job.score}% Afinidad)',
            style: const TextStyle(
              color: Colors.white,
              fontWeight: FontWeight.w900,
              fontSize: 17,
              height: 1.3,
            ),
          ),
          const SizedBox(height: 6),
          Text(
            'Ubicación: ${job.location} | Salario: ${job.salary}',
            style: const TextStyle(
              color: NeoAnimeTheme.mechYellow,
              fontSize: 14,
              fontWeight: FontWeight.w800,
            ),
          ),
          const SizedBox(height: 12),
          Row(
            mainAxisAlignment: MainAxisAlignment.end,
            children: [
              NeoButton(
                backgroundColor: NeoAnimeTheme.whitePaper,
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
                shadowOffset: 2.5,
                onPressed: () => _launchURL(job.url),
                child: const Text(
                  'POSTULARME AHORA ↗',
                  style: TextStyle(fontWeight: FontWeight.w900, fontSize: 13),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildBentoTabBar() {
    return Container(
      margin: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
      child: Row(
        children: [
          _buildTabItem(0, 'RADAR (${_service.jobs.length})', Icons.work_outline),
          const SizedBox(width: 8),
          _buildTabItem(1, 'NOTICIAS (${_service.news.length})', Icons.newspaper),
          const SizedBox(width: 8),
          _buildTabItem(2, 'PERFIL JPV', Icons.person_outline),
          const SizedBox(width: 8),
          _buildTabItem(3, 'GUARDADOS (${_service.getFavoriteJobs().length})', Icons.bookmark_border),
        ],
      ),
    );
  }

  Widget _buildTabItem(int index, String title, IconData icon) {
    final bool isSelected = _activeTabIndex == index;
    return Expanded(
      child: NeoButton(
        backgroundColor: isSelected ? NeoAnimeTheme.mikuCyan : NeoAnimeTheme.whitePaper,
        padding: const EdgeInsets.symmetric(vertical: 12),
        shadowOffset: isSelected ? 3.5 : 2.0,
        onPressed: () => setState(() => _activeTabIndex = index),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(
              icon,
              size: 22,
              color: isSelected ? NeoAnimeTheme.blackInk : const Color(0xFF475569),
            ),
            const SizedBox(height: 6),
            Text(
              title,
              textAlign: TextAlign.center,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(
                color: NeoAnimeTheme.blackInk,
                fontWeight: isSelected ? FontWeight.w900 : FontWeight.w800,
                fontSize: 13,
                letterSpacing: 0.2,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildRadarTab() {
    final jobs = _filteredJobs;
    return Column(
      children: [
        _buildStatsBentoGrid(),
        _buildSearchBarAndFilters(),
        Expanded(
          child: jobs.isEmpty
              ? _buildEmptyState('No se encontraron vacantes con el filtro actual.')
              : ListView.builder(
                  padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                  itemCount: jobs.length,
                  itemBuilder: (context, index) => _buildJobCard(jobs[index]),
                ),
        ),
      ],
    );
  }

  Widget _buildStatsBentoGrid() {
    final summary = _service.summary;
    final dataAnalyst = summary['data_analyst_count'] ?? _service.jobs.where((j) => j.categories.contains('ANALISTA_DATOS')).length;
    final commercial = summary['commercial_analyst_count'] ?? _service.jobs.where((j) => j.categories.contains('ANALISTA_COMERCIAL')).length;
    final dataEng = summary['data_engineer_count'] ?? _service.jobs.where((j) => j.categories.contains('INGENIERO_DATOS')).length;
    final dev = summary['developer_count'] ?? _service.jobs.where((j) => j.categories.contains('DESARROLLADOR')).length;

    return Container(
      margin: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
      child: SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        child: Row(
          children: [
            _buildStatCard('📊 ANALISTA DATOS', '$dataAnalyst', NeoAnimeTheme.whitePaper),
            const SizedBox(width: 10),
            _buildStatCard('💼 COMERCIAL / BI', '$commercial', NeoAnimeTheme.mikuCyan),
            const SizedBox(width: 10),
            _buildStatCard('⚙️ ING. DATOS', '$dataEng', NeoAnimeTheme.mechYellow),
            const SizedBox(width: 10),
            _buildStatCard('💻 DESARROLLADOR', '$dev', NeoAnimeTheme.whitePaper),
            const SizedBox(width: 10),
            _buildStatCard('🔥 TIER S (85%+)', '${summary['tier_s'] ?? 10}', NeoAnimeTheme.akatsukiRed, textColor: Colors.white),
          ],
        ),
      ),
    );
  }

  Widget _buildStatCard(String label, String value, Color bg, {Color textColor = NeoAnimeTheme.blackInk}) {
    return Container(
      width: 150,
      padding: const EdgeInsets.symmetric(vertical: 10, horizontal: 12),
      decoration: BoxDecoration(
        color: bg,
        border: Border.all(color: NeoAnimeTheme.blackInk, width: NeoAnimeTheme.borderWidth),
        boxShadow: NeoAnimeTheme.hardShadowSm,
      ),
      child: Column(
        children: [
          Text(
            label,
            textAlign: TextAlign.center,
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
            style: TextStyle(
              fontSize: 11.5,
              fontWeight: FontWeight.w900,
              color: textColor.withValues(alpha: 0.95),
              letterSpacing: 0.3,
            ),
          ),
          const SizedBox(height: 4),
          Text(
            value,
            style: TextStyle(
              fontSize: 22,
              fontWeight: FontWeight.w900,
              color: textColor,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildSearchBarAndFilters() {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
      child: Column(
        children: [
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 2),
            decoration: BoxDecoration(
              color: NeoAnimeTheme.whitePaper,
              border: Border.all(color: NeoAnimeTheme.blackInk, width: NeoAnimeTheme.borderWidth),
              boxShadow: NeoAnimeTheme.hardShadowSm,
            ),
            child: TextField(
              controller: _searchController,
              style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700),
              onChanged: (val) => setState(() => _searchQuery = val),
              decoration: InputDecoration(
                hintText: 'Buscar vacante (ej. Analista, Power BI, SQL, Comercial, Remoto)...',
                hintStyle: const TextStyle(fontSize: 14.5, color: Color(0xFF64748B), fontWeight: FontWeight.w600),
                border: InputBorder.none,
                icon: const Icon(Icons.search, color: NeoAnimeTheme.blackInk, size: 24),
                suffixIcon: _searchQuery.isNotEmpty
                    ? IconButton(
                        icon: const Icon(Icons.clear, size: 22),
                        onPressed: () {
                          _searchController.clear();
                          setState(() => _searchQuery = '');
                        },
                      )
                    : null,
              ),
            ),
          ),
          const SizedBox(height: 10),
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              children: [
                _buildFilterChip('TODOS (${_service.jobs.length})', 'TODOS'),
                _buildFilterChip('📊 ANALISTA DE DATOS', 'ANALISTA_DATOS'),
                _buildFilterChip('💼 ANALISTA COMERCIAL', 'ANALISTA_COMERCIAL'),
                _buildFilterChip('⚙️ INGENIERO DE DATOS', 'INGENIERO_DATOS'),
                _buildFilterChip('💻 DESARROLLADOR', 'DESARROLLADOR'),
                _buildFilterChip('🔥 TIER S (85%+)', 'TIER_S'),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildFilterChip(String label, String key) {
    final bool isSelected = _selectedFilter == key;
    return Padding(
      padding: const EdgeInsets.only(right: 8),
      child: InkWell(
        onTap: () => setState(() => _selectedFilter = key),
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
          decoration: BoxDecoration(
            color: isSelected ? NeoAnimeTheme.blackInk : NeoAnimeTheme.whitePaper,
            border: Border.all(color: NeoAnimeTheme.blackInk, width: NeoAnimeTheme.borderWidth),
            boxShadow: isSelected ? NeoAnimeTheme.hardShadowSm : const [],
          ),
          child: Text(
            label,
            style: TextStyle(
              color: isSelected ? NeoAnimeTheme.whitePaper : NeoAnimeTheme.blackInk,
              fontWeight: FontWeight.w900,
              fontSize: 13,
              letterSpacing: 0.3,
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildJobCard(JobOffer job) {
    final Set<String> combinedSkills = {};
    for (var s in job.matchedSkills) {
      if (s.trim().isNotEmpty) combinedSkills.add(s);
    }
    for (var t in job.tags) {
      if (t.trim().isNotEmpty && !combinedSkills.contains(t.toUpperCase())) {
        combinedSkills.add(t);
      }
    }

    return NeoCard(
      padding: const EdgeInsets.all(18),
      margin: const EdgeInsets.only(bottom: 16),
      shadowOffset: 5.0,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              NeoTierBadge(
                tier: job.tier,
                score: job.score,
                label: job.badgeLabel,
              ),
              IconButton(
                padding: EdgeInsets.zero,
                constraints: const BoxConstraints(),
                icon: Icon(
                  job.isFavorite ? Icons.bookmark : Icons.bookmark_border,
                  color: job.isFavorite ? NeoAnimeTheme.akatsukiRed : NeoAnimeTheme.blackInk,
                  size: 28,
                ),
                onPressed: () async {
                  await _service.toggleFavorite(job);
                  setState(() {});
                },
              ),
            ],
          ),
          const SizedBox(height: 12),
          // Categoría Pilares
          if (job.categories.isNotEmpty) ...[
            Wrap(
              spacing: 6,
              runSpacing: 4,
              children: job.categories.map((cat) {
                String catName = cat.replaceAll('_', ' ');
                Color catColor = NeoAnimeTheme.softGray;
                if (cat == 'ANALISTA_DATOS') catColor = NeoAnimeTheme.mikuCyan;
                if (cat == 'ANALISTA_COMERCIAL') catColor = NeoAnimeTheme.mechYellow;
                if (cat == 'INGENIERO_DATOS') catColor = NeoAnimeTheme.unitPurple;
                return Container(
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                  decoration: BoxDecoration(
                    color: catColor,
                    border: Border.all(color: NeoAnimeTheme.blackInk, width: 1.5),
                  ),
                  child: Text(
                    catName,
                    style: const TextStyle(fontWeight: FontWeight.w900, fontSize: 11.5, letterSpacing: 0.3),
                  ),
                );
              }).toList(),
            ),
            const SizedBox(height: 8),
          ],
          Text(
            job.title,
            style: NeoAnimeTheme.jobTitle.copyWith(fontSize: 21, height: 1.25),
          ),
          const SizedBox(height: 6),
          Row(
            children: [
              const Icon(Icons.business_outlined, size: 18, color: Color(0xFF475569)),
              const SizedBox(width: 6),
              Text(
                job.company,
                style: const TextStyle(fontWeight: FontWeight.w900, fontSize: 16, color: Color(0xFF1E293B)),
              ),
              const SizedBox(width: 14),
              const Icon(Icons.public, size: 18, color: NeoAnimeTheme.radarGreen),
              const SizedBox(width: 6),
              Expanded(
                child: Text(
                  job.location,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 15, color: NeoAnimeTheme.radarGreen),
                ),
              ),
            ],
          ),
          const SizedBox(height: 10),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
            decoration: BoxDecoration(
              color: NeoAnimeTheme.softGray,
              border: Border.all(color: NeoAnimeTheme.blackInk, width: 1.8),
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                const Icon(Icons.attach_money, size: 18, color: NeoAnimeTheme.blackInk),
                Text(
                  job.salary,
                  style: const TextStyle(fontWeight: FontWeight.w900, fontSize: 14.5),
                ),
                const SizedBox(width: 10),
                Text(
                  '• ${job.source}',
                  style: const TextStyle(fontSize: 13, color: Color(0xFF475569), fontWeight: FontWeight.w800),
                ),
              ],
            ),
          ),
          const SizedBox(height: 12),
          // Stack Tecnológico con Iconos y Logos Visuales
          if (combinedSkills.isNotEmpty) ...[
            const Text(
              'STACK & SKILLS REQUERIDOS:',
              style: TextStyle(
                fontWeight: FontWeight.w900,
                fontSize: 12,
                color: Color(0xFF475569),
                letterSpacing: 0.5,
              ),
            ),
            const SizedBox(height: 6),
            Wrap(
              spacing: 6,
              runSpacing: 6,
              children: combinedSkills.map((skill) => TechStackBadge(skill: skill)).toList(),
            ),
            const SizedBox(height: 12),
          ],
          Text(
            job.description,
            maxLines: 4,
            overflow: TextOverflow.ellipsis,
            style: NeoAnimeTheme.bodyRegular.copyWith(fontSize: 15, height: 1.5),
          ),
          const SizedBox(height: 14),
          Row(
            children: [
              Expanded(
                child: NeoButton(
                  backgroundColor: NeoAnimeTheme.akatsukiRed,
                  padding: const EdgeInsets.symmetric(vertical: 13),
                  shadowOffset: 3.5,
                  onPressed: () => _launchURL(job.url),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: const [
                      Text(
                        'POSTULARME AHORA ↗',
                        style: TextStyle(
                          color: Colors.white,
                          fontWeight: FontWeight.w900,
                          fontSize: 15,
                          letterSpacing: 0.5,
                        ),
                      ),
                    ],
                  ),
                ),
              ),
              const SizedBox(width: 10),
              NeoButton(
                backgroundColor: job.isApplied ? NeoAnimeTheme.radarGreen : NeoAnimeTheme.whitePaper,
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 13),
                shadowOffset: 2.5,
                onPressed: () async {
                  await _service.toggleApplied(job);
                  setState(() {});
                },
                child: Row(
                  children: [
                    Icon(
                      job.isApplied ? Icons.check_circle : Icons.check_circle_outline,
                      size: 20,
                      color: job.isApplied ? Colors.white : NeoAnimeTheme.blackInk,
                    ),
                    const SizedBox(width: 6),
                    Text(
                      job.isApplied ? 'POSTULADO' : 'MARCAR',
                      style: TextStyle(
                        color: job.isApplied ? Colors.white : NeoAnimeTheme.blackInk,
                        fontWeight: FontWeight.w900,
                        fontSize: 13.5,
                        letterSpacing: 0.3,
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildNewsTab() {
    final newsList = _service.news;
    return ListView.builder(
      padding: const EdgeInsets.all(16),
      itemCount: newsList.length,
      itemBuilder: (context, index) {
        final news = newsList[index];
        return NeoCard(
          padding: const EdgeInsets.all(16),
          margin: const EdgeInsets.only(bottom: 14),
          shadowOffset: 4.5,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  NeoBadge(
                    label: news.category,
                    backgroundColor: NeoAnimeTheme.unitPurple,
                    textColor: Colors.white,
                  ),
                  Text(
                    news.date,
                    style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w800, color: Color(0xFF475569)),
                  ),
                ],
              ),
              const SizedBox(height: 10),
              Text(
                news.title,
                style: NeoAnimeTheme.headerTitle.copyWith(fontSize: 18, height: 1.3),
              ),
              const SizedBox(height: 8),
              Text(
                news.summary,
                style: NeoAnimeTheme.bodyRegular.copyWith(fontSize: 15, height: 1.5),
              ),
              const SizedBox(height: 12),
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(
                    'Fuente: ${news.source} • ${news.readTime}',
                    style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w800, color: Color(0xFF475569)),
                  ),
                  NeoButton(
                    backgroundColor: NeoAnimeTheme.whitePaper,
                    padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
                    shadowOffset: 2.5,
                    onPressed: () => _launchURL(news.url),
                    child: const Text(
                      'LEER MÁS ↗',
                      style: TextStyle(fontWeight: FontWeight.w900, fontSize: 13),
                    ),
                  ),
                ],
              ),
            ],
          ),
        );
      },
    );
  }

  Widget _buildProfileTab() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          NeoCard(
            backgroundColor: NeoAnimeTheme.whitePaper,
            padding: const EdgeInsets.all(18),
            shadowOffset: 5.0,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Container(
                      width: 58,
                      height: 58,
                      decoration: BoxDecoration(
                        color: NeoAnimeTheme.blackInk,
                        border: Border.all(color: NeoAnimeTheme.blackInk, width: 2.5),
                        boxShadow: NeoAnimeTheme.hardShadowSm,
                      ),
                      child: const Center(
                        child: Text(
                          'JPV',
                          style: TextStyle(
                            color: Colors.white,
                            fontWeight: FontWeight.w900,
                            fontSize: 18,
                            letterSpacing: 0.5,
                          ),
                        ),
                      ),
                    ),
                    const SizedBox(width: 14),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: const [
                          Text(
                            'Ing. Juancito Peña Vizcaíno',
                            style: TextStyle(fontWeight: FontWeight.w900, fontSize: 20),
                          ),
                          SizedBox(height: 3),
                          Text(
                            'Data & Commercial Analyst | Data Engineer | Full Stack',
                            style: TextStyle(fontSize: 14, color: Color(0xFF475569), fontWeight: FontWeight.w800),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 18),
                const Text(
                  'LOS 4 PILARES DE DETECCIÓN Y MATCHING IA:',
                  style: TextStyle(fontWeight: FontWeight.w900, fontSize: 14, letterSpacing: 0.5),
                ),
                const SizedBox(height: 8),
                _buildProfileParam('1. Analista de Datos:', 'Power BI, DAX, SQL Server, Modelado Kimball, Reporting'),
                _buildProfileParam('2. Analista Comercial:', 'Pricing, Sales Ops, Revenue Analytics, KPIs Comerciales'),
                _buildProfileParam('3. Ingeniero de Datos:', 'Pipelines ETL, Python, SQL Server, BigQuery, PostgreSQL'),
                _buildProfileParam('4. Desarrollador:', 'Flutter/Dart Mobile, Python FastAPI, .NET/C#, React'),
                const SizedBox(height: 14),
                const Text(
                  'CONDICIÓN GEOGRÁFICA INMUTABLE:',
                  style: TextStyle(fontWeight: FontWeight.w900, fontSize: 13, letterSpacing: 0.4),
                ),
                const SizedBox(height: 6),
                _buildProfileParam('Modalidad:', '100% Remoto Exclusivo (Worldwide / LATAM / RD)'),
                _buildProfileParam('Pretensión:', 'USD \$3,500 - \$8,000+ / mes'),
                _buildProfileParam('Canal Móvil:', 'Firebase Cloud Messaging + Telegram Push'),
              ],
            ),
          ),
          const SizedBox(height: 14),
          NeoCard(
            backgroundColor: NeoAnimeTheme.mikuCyan,
            padding: const EdgeInsets.all(18),
            shadowOffset: 5.0,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  '⚡ COMPUERTA DE NOTIFICACIÓN PRIORITARIA AL MÓVIL',
                  style: TextStyle(fontWeight: FontWeight.w900, fontSize: 15, letterSpacing: 0.3),
                ),
                const SizedBox(height: 8),
                const Text(
                  'Cuando el motor detecta una vacante de Tier S (Match >= 85%) en cualquiera de tus 4 pilares, despacha la notificación push directa al teléfono con el link de postulación inmediata.',
                  style: TextStyle(fontSize: 14, height: 1.5, fontWeight: FontWeight.w700),
                ),
                const SizedBox(height: 14),
                NeoButton(
                  backgroundColor: NeoAnimeTheme.blackInk,
                  padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 18),
                  shadowOffset: 3.5,
                  onPressed: _triggerSimulatedPush,
                  child: const Center(
                    child: Text(
                      'ENVIAR ALERTA DE PRUEBA AL MÓVIL',
                      style: TextStyle(color: Colors.white, fontWeight: FontWeight.w900, fontSize: 13, letterSpacing: 0.5),
                    ),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildProfileParam(String key, String value) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            '$key ',
            style: const TextStyle(fontWeight: FontWeight.w900, fontSize: 13.5),
          ),
          Expanded(
            child: Text(
              value,
              style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 13.5, color: Color(0xFF334155)),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildSavedTab() {
    final favJobs = _service.getFavoriteJobs();
    if (favJobs.isEmpty) {
      return _buildEmptyState('Aún no has guardado ninguna vacante en favoritos.');
    }
    return ListView.builder(
      padding: const EdgeInsets.all(16),
      itemCount: favJobs.length,
      itemBuilder: (context, index) => _buildJobCard(favJobs[index]),
    );
  }

  Widget _buildEmptyState(String message) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(32),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Icon(Icons.inbox_outlined, size: 48, color: NeoAnimeTheme.blackInk),
            const SizedBox(height: 12),
            Text(
              message,
              textAlign: TextAlign.center,
              style: NeoAnimeTheme.bodyBold,
            ),
          ],
        ),
      ),
    );
  }
}
