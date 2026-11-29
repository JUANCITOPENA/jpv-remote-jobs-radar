class TechNews {
  final String id;
  final String title;
  final String category;
  final String source;
  final String impact;
  final String date;
  final String summary;
  final String url;
  final String readTime;

  TechNews({
    required this.id,
    required this.title,
    required this.category,
    required this.source,
    required this.impact,
    required this.date,
    required this.summary,
    required this.url,
    required this.readTime,
  });

  factory TechNews.fromJson(Map<String, dynamic> json) {
    return TechNews(
      id: json['id'] ?? '',
      title: json['title'] ?? 'Sin título',
      category: json['category'] ?? 'TENDENCIAS',
      source: json['source'] ?? 'Tech News',
      impact: json['impact'] ?? 'INFO',
      date: json['date'] ?? '',
      summary: json['summary'] ?? '',
      url: json['url'] ?? '',
      readTime: json['read_time'] ?? '3 min',
    );
  }
}
