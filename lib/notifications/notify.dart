import 'package:flutter_local_notifications/flutter_local_notifications.dart';

class NotifyService {
  static final _notifications = FlutterLocalNotificationsPlugin();

  static Future init() async {
    const android = AndroidInitializationSettings('@mipmap/ic_launcher'); 
    const settings = InitializationSettings(android: android);
    await _notifications.initialize(settings);
  }

  static Future showNotification(String title, String message) async {
    const details = NotificationDetails(
      android: AndroidNotificationDetails(
        'arb_channel',
        'Arbitrage Alerts', 
        importance: Importance.high,
        priority: Priority.high,
        )
    );

    await _notifications.show(0, title, message, details);
  }
}