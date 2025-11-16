import 'dart:convert';
import 'package:http/http.dart' as http;

class ApiService {
  static const String baseUrl = "http://10.0.2.2:3000";

  static Future<Map<String, dynamic>> getArbitrage() async {
    final res = await http.get(Uri.parse("$baseUrl/arbitrage"));
    return json.decode(res.body);
  }
}
