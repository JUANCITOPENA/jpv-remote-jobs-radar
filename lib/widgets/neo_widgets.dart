import 'package:flutter/material.dart';
import '../theme/neo_anime_theme.dart';

/// Botón Físico Neo-Brutalist Anime con microanimación de presión
class NeoButton extends StatefulWidget {
  final Widget child;
  final VoidCallback? onPressed;
  final Color backgroundColor;
  final EdgeInsetsGeometry padding;
  final double borderWidth;
  final double shadowOffset;
  final bool fullWidth;

  const NeoButton({
    super.key,
    required this.child,
    required this.onPressed,
    this.backgroundColor = NeoAnimeTheme.whitePaper,
    this.padding = const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
    this.borderWidth = NeoAnimeTheme.borderWidth,
    this.shadowOffset = 4.0,
    this.fullWidth = false,
  });

  @override
  State<NeoButton> createState() => _NeoButtonState();
}

class _NeoButtonState extends State<NeoButton> {
  bool _isPressed = false;

  @override
  Widget build(BuildContext context) {
    final double offset = _isPressed ? 0.0 : widget.shadowOffset;
    final double translate = _isPressed ? widget.shadowOffset : 0.0;

    Widget buttonBody = AnimatedContainer(
      duration: const Duration(milliseconds: 70),
      curve: Curves.easeOut,
      transform: Matrix4.translationValues(translate, translate, 0),
      padding: widget.padding,
      decoration: BoxDecoration(
        color: widget.backgroundColor,
        border: Border.all(
          color: NeoAnimeTheme.blackInk,
          width: widget.borderWidth,
        ),
        boxShadow: offset > 0
            ? [
                BoxShadow(
                  color: NeoAnimeTheme.blackInk,
                  offset: Offset(offset, offset),
                  blurRadius: 0,
                  spreadRadius: 0,
                ),
              ]
            : [],
      ),
      child: widget.child,
    );

    if (widget.fullWidth) {
      buttonBody = SizedBox(width: double.infinity, child: Center(child: buttonBody));
    }

    return GestureDetector(
      onTapDown: (_) => setState(() => _isPressed = true),
      onTapUp: (_) {
        setState(() => _isPressed = false);
        widget.onPressed?.call();
      },
      onTapCancel: () => setState(() => _isPressed = false),
      child: buttonBody,
    );
  }
}

/// Tarjeta Contenedora Bento Neo-Brutalist
class NeoCard extends StatelessWidget {
  final Widget child;
  final Color backgroundColor;
  final EdgeInsetsGeometry padding;
  final EdgeInsetsGeometry margin;
  final double shadowOffset;
  final VoidCallback? onTap;

  const NeoCard({
    super.key,
    required this.child,
    this.backgroundColor = NeoAnimeTheme.whitePaper,
    this.padding = const EdgeInsets.all(16),
    this.margin = const EdgeInsets.only(bottom: 16),
    this.shadowOffset = 4.0,
    this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    Widget card = Container(
      margin: margin,
      padding: padding,
      decoration: BoxDecoration(
        color: backgroundColor,
        border: Border.all(
          color: NeoAnimeTheme.blackInk,
          width: NeoAnimeTheme.borderWidth,
        ),
        boxShadow: [
          BoxShadow(
            color: NeoAnimeTheme.blackInk,
            offset: Offset(shadowOffset, shadowOffset),
            blurRadius: 0,
            spreadRadius: 0,
          ),
        ],
      ),
      child: child,
    );

    if (onTap != null) {
      return InkWell(
        onTap: onTap,
        splashColor: Colors.transparent,
        highlightColor: Colors.transparent,
        child: card,
      );
    }
    return card;
  }
}

/// Badge / Chip estilo viñeta Anime
class NeoBadge extends StatelessWidget {
  final String label;
  final Color backgroundColor;
  final Color textColor;
  final IconData? icon;

  const NeoBadge({
    super.key,
    required this.label,
    this.backgroundColor = NeoAnimeTheme.softGray,
    this.textColor = NeoAnimeTheme.blackInk,
    this.icon,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
      decoration: BoxDecoration(
        color: backgroundColor,
        border: Border.all(
          color: NeoAnimeTheme.blackInk,
          width: NeoAnimeTheme.borderThin,
        ),
        boxShadow: const [
          BoxShadow(
            color: NeoAnimeTheme.blackInk,
            offset: Offset(2.0, 2.0),
            blurRadius: 0,
            spreadRadius: 0,
          ),
        ],
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          if (icon != null) ...[
            Icon(icon, size: 16, color: textColor),
            const SizedBox(width: 6),
          ],
          Text(
            label.toUpperCase(),
            style: TextStyle(
              color: textColor,
              fontWeight: FontWeight.w900,
              fontSize: 12.5,
              letterSpacing: 0.4,
            ),
          ),
        ],
      ),
    );
  }
}

/// Badge Visual de Tecnología / Stack con Iconos y Colores Canónicos
class TechStackBadge extends StatelessWidget {
  final String skill;

  const TechStackBadge({super.key, required this.skill});

  @override
  Widget build(BuildContext context) {
    final s = skill.toUpperCase().trim();
    IconData icon = Icons.code_rounded;
    Color bg = const Color(0xFFF1F5F9);
    Color iconColor = NeoAnimeTheme.blackInk;
    String display = skill;

    if (s.contains('POWER BI')) {
      icon = Icons.bar_chart_rounded;
      bg = const Color(0xFFFEF08A); // Yellow Power BI
      iconColor = const Color(0xFF854D0E);
      display = 'Power BI';
    } else if (s.contains('SQL') || s.contains('T-SQL')) {
      icon = Icons.storage_rounded;
      bg = const Color(0xFFFED7AA); // Orange Database
      iconColor = const Color(0xFF9A3412);
      display = s.contains('SERVER') ? 'SQL Server' : 'SQL';
    } else if (s.contains('DAX') || s.contains('KIMBALL') || s.contains('STAR SCHEMA')) {
      icon = Icons.account_tree_rounded;
      bg = const Color(0xFFFDE047);
      iconColor = const Color(0xFF713F12);
      display = s.contains('KIMBALL') ? 'Kimball' : (s.contains('DAX') ? 'DAX' : 'Star Schema');
    } else if (s.contains('PYTHON')) {
      icon = Icons.terminal_rounded;
      bg = const Color(0xFFBAE6FD); // Sky Blue Python
      iconColor = const Color(0xFF0369A1);
      display = 'Python';
    } else if (s.contains('FLUTTER')) {
      icon = Icons.flutter_dash;
      bg = const Color(0xFFA5F3FC); // Cyan Flutter
      iconColor = const Color(0xFF0E7490);
      display = 'Flutter';
    } else if (s.contains('DART')) {
      icon = Icons.bolt_rounded;
      bg = const Color(0xFF99F6E4);
      iconColor = const Color(0xFF0F766E);
      display = 'Dart';
    } else if (s.contains('.NET') || s.contains('C#')) {
      icon = Icons.developer_board_rounded;
      bg = const Color(0xFFDDD6FE); // Purple .NET
      iconColor = const Color(0xFF6D28D9);
      display = s.contains('C#') ? 'C#' : '.NET 9';
    } else if (s.contains('FABRIC') || s.contains('AZURE')) {
      icon = Icons.cloud_rounded;
      bg = const Color(0xFFBFDBFE);
      iconColor = const Color(0xFF1D4ED8);
      display = s.contains('FABRIC') ? 'MS Fabric' : 'Azure';
    } else if (s.contains('ETL') || s.contains('POWER QUERY')) {
      icon = Icons.sync_alt_rounded;
      bg = const Color(0xFFCCFBF1);
      iconColor = const Color(0xFF115E59);
      display = s.contains('QUERY') ? 'Power Query' : 'ETL Pipelines';
    } else if (s.contains('EXCEL')) {
      icon = Icons.table_chart_rounded;
      bg = const Color(0xFFBBF7D0); // Green Excel
      iconColor = const Color(0xFF166534);
      display = 'Excel Pro';
    } else if (s.contains('AI') || s.contains('LLM')) {
      icon = Icons.auto_awesome_rounded;
      bg = const Color(0xFFF5D0FE); // Violet AI
      iconColor = const Color(0xFF86198F);
      display = 'IA / LLMs';
    } else if (s.contains('FACTURACIÓN') || s.contains('COMMERCIAL') || s.contains('VENTAS') || s.contains('INVENTARIOS') || s.contains('ERP') || s.contains('KPIS')) {
      icon = Icons.receipt_long_rounded;
      bg = const Color(0xFFFDE68A);
      iconColor = const Color(0xFF92400E);
      display = s.contains('INVENTARIOS') ? 'Inventarios' : (s.contains('FACTURACIÓN') ? 'Facturación' : (s.contains('ERP') ? 'ERP' : 'Comercial'));
    } else if (s.contains('ESPAÑOL')) {
      icon = Icons.translate_rounded;
      bg = const Color(0xFFA7F3D0);
      iconColor = const Color(0xFF047857);
      display = 'Español Nativo';
    } else if (s.contains('GIT')) {
      icon = Icons.merge_type_rounded;
      bg = const Color(0xFFFFEDD5);
      iconColor = const Color(0xFFC2410C);
      display = 'Git/GitHub';
    }

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
      decoration: BoxDecoration(
        color: bg,
        border: Border.all(
          color: NeoAnimeTheme.blackInk,
          width: 1.8,
        ),
        boxShadow: const [
          BoxShadow(
            color: NeoAnimeTheme.blackInk,
            offset: Offset(2.0, 2.0),
            blurRadius: 0,
            spreadRadius: 0,
          ),
        ],
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 16, color: iconColor),
          const SizedBox(width: 6),
          Text(
            display,
            style: const TextStyle(
              color: NeoAnimeTheme.blackInk,
              fontWeight: FontWeight.w900,
              fontSize: 13,
              letterSpacing: 0.2,
            ),
          ),
        ],
      ),
    );
  }
}

/// Badge de Afinidad JPV (Tier S / A / B)
class NeoTierBadge extends StatelessWidget {
  final String tier;
  final int score;
  final String label;

  const NeoTierBadge({
    super.key,
    required this.tier,
    required this.score,
    required this.label,
  });

  Color get _tierColor {
    switch (tier) {
      case 'TIER_S':
        return NeoAnimeTheme.akatsukiRed;
      case 'TIER_A':
        return NeoAnimeTheme.mikuCyan;
      default:
        return NeoAnimeTheme.mechYellow;
    }
  }

  Color get _textColor {
    switch (tier) {
      case 'TIER_S':
        return NeoAnimeTheme.whitePaper;
      default:
        return NeoAnimeTheme.blackInk;
    }
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 7),
      decoration: BoxDecoration(
        color: _tierColor,
        border: Border.all(
          color: NeoAnimeTheme.blackInk,
          width: NeoAnimeTheme.borderWidth,
        ),
        boxShadow: const [
          BoxShadow(
            color: NeoAnimeTheme.blackInk,
            offset: Offset(3.0, 3.0),
            blurRadius: 0,
            spreadRadius: 0,
          ),
        ],
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text(
            label,
            style: TextStyle(
              color: _textColor,
              fontWeight: FontWeight.w900,
              fontSize: 13,
              letterSpacing: 0.4,
            ),
          ),
          const SizedBox(width: 8),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2),
            decoration: BoxDecoration(
              color: NeoAnimeTheme.blackInk,
              borderRadius: BorderRadius.circular(3),
            ),
            child: Text(
              '$score%',
              style: const TextStyle(
                color: NeoAnimeTheme.whitePaper,
                fontWeight: FontWeight.w900,
                fontSize: 13,
              ),
            ),
          ),
        ],
      ),
    );
  }
}
