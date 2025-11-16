import 'package:flutter/material.dart';
import 'screens/home.dart';
import 'notifications/notify.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await NotifyService.init();

  runApp(const App());
}

class App extends StatelessWidget {
  const App({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      home: const Home(),
      theme: ThemeData(primarySwatch: Colors.blue),
    );
  }
}
