import 'package:flutter/material.dart';
import 'screens/home_screen.dart';
import 'theme/neo_anime_theme.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const JpvRemoteJobsApp());
}

class JpvRemoteJobsApp extends StatelessWidget {
  const JpvRemoteJobsApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'JPV Remote Jobs & News Radar',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        scaffoldBackgroundColor: NeoAnimeTheme.bgCanvasLight,
        primaryColor: NeoAnimeTheme.akatsukiRed,
        fontFamily: 'Roboto',
        colorScheme: const ColorScheme.light(
          primary: NeoAnimeTheme.akatsukiRed,
          secondary: NeoAnimeTheme.mikuCyan,
          surface: NeoAnimeTheme.whitePaper,
          error: NeoAnimeTheme.akatsukiRed,
          onPrimary: Colors.white,
          onSurface: NeoAnimeTheme.blackInk,
        ),
      ),
      home: const HomeScreen(),
    );
  }
}
