class JobOffer {
  final String id;
  final String title;
  final String company;
  final String companyLogo;
  final String url;
  final String location;
  final String salary;
  final List<String> tags;
  final String description;
  final String publishedAt;
  final String source;
  final List<String> categories;
  final int score;
  final String tier;
  final String badgeLabel;
  final String badgeColor;
  final List<String> matchedSkills;
  bool isFavorite;
  bool isApplied;

  JobOffer({
    required this.id,
    required this.title,
    required this.company,
    required this.companyLogo,
    required this.url,
    required this.location,
    required this.salary,
    required this.tags,
    required this.description,
    required this.publishedAt,
    required this.source,
    required this.categories,
    required this.score,
    required this.tier,
    required this.badgeLabel,
    required this.badgeColor,
    required this.matchedSkills,
    this.isFavorite = false,
    this.isApplied = false,
  });

  factory JobOffer.fromJson(Map<String, dynamic> json) {
    return JobOffer(
      id: json['id'] ?? '',
      title: json['title'] ?? 'Sin título',
      company: json['company'] ?? 'Empresa Confidencial',
      companyLogo: json['company_logo'] ?? '',
      url: json['url'] ?? '',
      location: json['location'] ?? '100% Remoto',
      salary: json['salary'] ?? 'USD Negociable',
      tags: List<String>.from(json['tags'] ?? []),
      description: json['description'] ?? '',
      publishedAt: json['published_at'] ?? '',
      source: json['source'] ?? 'Portal Público',
      categories: List<String>.from(json['categories'] ?? []),
      score: json['score'] ?? 50,
      tier: json['tier'] ?? 'TIER_B',
      badgeLabel: json['badge_label'] ?? 'COMPATIBLE',
      badgeColor: json['badge_color'] ?? '#FFE600',
      matchedSkills: List<String>.from(json['matched_skills'] ?? []),
    );
  }

  Map<String, dynamic> toJson() => {
    'id': id,
    'title': title,
    'company': company,
    'company_logo': companyLogo,
    'url': url,
    'location': location,
    'salary': salary,
    'tags': tags,
    'description': description,
    'published_at': publishedAt,
    'source': source,
    'categories': categories,
    'score': score,
    'tier': tier,
    'badge_label': badgeLabel,
    'badge_color': badgeColor,
    'matched_skills': matchedSkills,
    'isFavorite': isFavorite,
    'isApplied': isApplied,
  };
}
