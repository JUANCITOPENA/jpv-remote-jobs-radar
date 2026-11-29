import 'dart:convert';
import 'package:flutter/services.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../models/job_model.dart';
import '../models/news_model.dart';

class JobService {
  static const String _favKey = 'jpv_fav_jobs';
  static const String _appliedKey = 'jpv_applied_jobs';

  List<JobOffer> _jobs = [];
  List<TechNews> _news = [];
  Map<String, dynamic> _summary = {};

  List<JobOffer> get jobs => _jobs;
  List<TechNews> get news => _news;
  Map<String, dynamic> get summary => _summary;

  Future<void> init() async {
    await loadData();
    await _loadPreferences();
  }

  Future<void> loadData() async {
    try {
      // 1. Cargar Empleos
      final jobsString = await rootBundle.loadString('data/remote_jobs.json');
      final List<dynamic> jobsJson = json.decode(jobsString);
      _jobs = jobsJson.map((e) => JobOffer.fromJson(e)).toList();

      // 2. Cargar Noticias Tech
      final newsString = await rootBundle.loadString('data/tech_news.json');
      final List<dynamic> newsJson = json.decode(newsString);
      _news = newsJson.map((e) => TechNews.fromJson(e)).toList();

      // 3. Cargar Resumen
      final summaryString = await rootBundle.loadString('data/radar_summary.json');
      _summary = json.decode(summaryString);
    } catch (e) {
      // Fallback defensivo si los assets se cargan en modo web o desarrollo inicial
      _jobs = [];
      _news = [];
    }
  }

  Future<void> _loadPreferences() async {
    final prefs = await SharedPreferences.getInstance();
    final favList = prefs.getStringList(_favKey) ?? [];
    final appliedList = prefs.getStringList(_appliedKey) ?? [];

    for (var job in _jobs) {
      job.isFavorite = favList.contains(job.id);
      job.isApplied = appliedList.contains(job.id);
    }
  }

  Future<void> toggleFavorite(JobOffer job) async {
    job.isFavorite = !job.isFavorite;
    final prefs = await SharedPreferences.getInstance();
    final favList = _jobs.where((j) => j.isFavorite).map((j) => j.id).toList();
    await prefs.setStringList(_favKey, favList);
  }

  Future<void> toggleApplied(JobOffer job) async {
    job.isApplied = !job.isApplied;
    final prefs = await SharedPreferences.getInstance();
    final appliedList = _jobs.where((j) => j.isApplied).map((j) => j.id).toList();
    await prefs.setStringList(_appliedKey, appliedList);
  }

  List<JobOffer> getFavoriteJobs() {
    return _jobs.where((j) => j.isFavorite).toList();
  }

  List<JobOffer> getAppliedJobs() {
    return _jobs.where((j) => j.isApplied).toList();
  }
}
