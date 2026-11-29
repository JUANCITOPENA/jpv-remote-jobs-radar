import 'package:flutter_test/flutter_test.dart';
import 'package:jpv_remote_jobs_app/main.dart';

void main() {
  testWidgets('Smoke test de inicialización de JpvRemoteJobsApp', (WidgetTester tester) async {
    await tester.pumpWidget(const JpvRemoteJobsApp());
    await tester.pump();
    expect(find.byType(JpvRemoteJobsApp), findsOneWidget);
  });
}
