function compareAll(pricesArray) {
  const clean = pricesArray.filter(p => p && (p.btc != null || p.eth != null || p.usdt != null));

  function pairOpportunities(key) {
    const ops = [];
    for (let i = 0; i < clean.length; i++) {
      for (let j = 0; j < clean.length; j++) {
        if (i === j) continue;
        const buy = clean[i];
        const sell = clean[j];
        const buyPrice = buy[key];
        const sellPrice = sell[key];

        // skip if either side missing
        if (buyPrice == null || sellPrice == null) continue;

        const profitPercent = ((sellPrice - buyPrice) / buyPrice) * 100;

        ops.push({
          pair: key.toUpperCase(),
          buyFrom: buy.exchange,
          sellTo: sell.exchange,
          buyPrice,
          sellPrice,
          profitPercent: Number(profitPercent.toFixed(6))
        });
      }
    }
    return ops.sort((a, b) => b.profitPercent - a.profitPercent);
  }

  return {
    btc: pairOpportunities('btc'),
    eth: pairOpportunities('eth'),
    usdt: pairOpportunities('usdt')
  };
}

module.exports = compareAll;
