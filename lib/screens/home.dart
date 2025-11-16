import 'package:flutter/material.dart';
import '/services/api_service.dart';
import '../notifications/notify.dart';

class Home extends StatefulWidget {
  const Home({super.key});

  @override
  State<Home> createState() => _HomeState();
}

class _HomeState extends State<Home> {
  bool loading = true;
  Map<String, dynamic> data = {};
  double alertThreshold = 1.0;

  @override
  void initState() {
    super.initState();
    load();
  }

  Future load() async {
    final result = await ApiService.getArbitrage();
    data = result;
    checkForAlerts();
    setState(() => loading = false);
  }

  void checkForAlerts() {
    for (var item in [
      ...data["opportunities"]["topBtc"],
      ...data["opportunities"]["topEth"],
      ...data["opportunities"]["topUsdt"]
    ]) {
      if (item["profitPercent"] >= alertThreshold) {
        NotifyService.showNotification(
          "Arbitrage Opportunity!",
          "${item["pair"]}: Buy ${item["buyFrom"]}, Sell ${item["sellTo"]} → ${item["profitPercent"].toStringAsFixed(2)}%",
        );
      }
    }
  }

  Widget tradeCard(dynamic item) {
    return Card(
      margin: const EdgeInsets.symmetric(vertical: 6, horizontal: 12),
      child: ListTile(
        title: Text("${item['pair']} Arbitrage"),
        subtitle: Text(
            "Buy: ${item['buyFrom']} @ ${item['buyPrice']} → Sell: ${item['sellTo']} @ ${item['sellPrice']}"),
        trailing: Text(
          "${item['profitPercent'].toStringAsFixed(2)}%",
          style: const TextStyle(color: Colors.green, fontSize: 16),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text("Micro Arbitrage Tracker"),
        actions: [
          IconButton(
              icon: const Icon(Icons.refresh),
              onPressed: () {
                setState(() => loading = true);
                load();
              })
        ],
      ),
      body: loading
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              children: [
                const SizedBox(height: 12),
                const Center(
                    child: Text("Top BTC Opportunities",
                        style: TextStyle(
                            fontSize: 18, fontWeight: FontWeight.bold))),
                ...data["opportunities"]["topBtc"]
                    .map<Widget>((item) => tradeCard(item))
                    .toList(),
                const SizedBox(height: 12),
                const Center(
                    child: Text("Top ETH Opportunities",
                        style: TextStyle(
                            fontSize: 18, fontWeight: FontWeight.bold))),
                ...data["opportunities"]["topEth"]
                    .map<Widget>((item) => tradeCard(item))
                    .toList(),
                const SizedBox(height: 12),
                const Center(
                    child: Text("Top USDT Opportunities",
                        style: TextStyle(
                            fontSize: 18, fontWeight: FontWeight.bold))),
                ...data["opportunities"]["topUsdt"]
                    .map<Widget>((item) => tradeCard(item))
                    .toList(),
              ],
            ),
    );
  }
}
