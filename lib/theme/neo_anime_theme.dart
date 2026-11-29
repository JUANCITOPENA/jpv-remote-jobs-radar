import 'package:flutter/material.dart';

class NeoAnimeTheme {
  // Paleta Neo-Brutalist Anime Minimalista
  static const Color bgCanvasLight = Color(0xFFF7F4EE); // Papel manga marfil
  static const Color bgCanvasDark = Color(0xFF0F1117);  // Noche cyberpunk
  static const Color blackInk = Color(0xFF000000);      // Tinta negra pura
  static const Color whitePaper = Color(0xFFFFFFFF);    // Blanco viñeta
  
  // Acentos Anime de Alto Impacto
  static const Color akatsukiRed = Color(0xFFFF2A55);   // Cyber Crimson / Akatsuki
  static const Color mikuCyan = Color(0xFF00F0FF);      // Neón Cyan futurista
  static const Color mechYellow = Color(0xFFFFE600);    // Amarillo Mecha
  static const Color unitPurple = Color(0xFFA855F7);    // Púrpura Evangelion
  static const Color radarGreen = Color(0xFF10B981);    // Verde Radar activo
  static const Color softGray = Color(0xFFE2E8F0);      // Borde neutro

  // Bordes y Sombras Canónicas Neo-Brutalist
  static const double borderWidth = 2.5;
  static const double borderThin = 1.8;
  
  static Border get hardBorder => Border.all(color: blackInk, width: borderWidth);
  static Border get thinBorder => Border.all(color: blackInk, width: borderThin);
  
  static List<BoxShadow> get hardShadowSm => [
    const BoxShadow(
      color: blackInk,
      offset: Offset(2.5, 2.5),
      blurRadius: 0,
      spreadRadius: 0,
    ),
  ];

  static List<BoxShadow> get hardShadowMd => [
    const BoxShadow(
      color: blackInk,
      offset: Offset(4.0, 4.0),
      blurRadius: 0,
      spreadRadius: 0,
    ),
  ];

  static List<BoxShadow> get hardShadowLg => [
    const BoxShadow(
      color: blackInk,
      offset: Offset(6.0, 6.0),
      blurRadius: 0,
      spreadRadius: 0,
    ),
  ];

  static TextStyle get headerTitle => const TextStyle(
    color: blackInk,
    fontWeight: FontWeight.w900,
    fontSize: 24,
    letterSpacing: -0.5,
  );

  static TextStyle get heroTitle => const TextStyle(
    color: blackInk,
    fontWeight: FontWeight.w900,
    fontSize: 32,
    letterSpacing: -0.8,
  );

  static TextStyle get jobTitle => const TextStyle(
    color: blackInk,
    fontWeight: FontWeight.w900,
    fontSize: 20,
    height: 1.3,
    letterSpacing: -0.3,
  );

  static TextStyle get bodyBold => const TextStyle(
    color: blackInk,
    fontWeight: FontWeight.w800,
    fontSize: 16,
  );

  static TextStyle get bodyRegular => const TextStyle(
    color: Color(0xFF1E293B),
    fontWeight: FontWeight.w500,
    fontSize: 15,
    height: 1.55,
  );

  static TextStyle get tagText => const TextStyle(
    color: blackInk,
    fontWeight: FontWeight.w800,
    fontSize: 13,
    letterSpacing: 0.4,
  );
}
