const fetch = require("node-fetch");

async function getBybitPrices() {
  try {
    const [btcResp, ethResp, usdtResp] = await Promise.all([
      fetch("https://api.bybit.com/v5/market/tickers?category=spot&symbol=BTCUSDT"),
      fetch("https://api.bybit.com/v5/market/tickers?category=spot&symbol=ETHUSDT"),
      fetch("https://api.bybit.com/v5/market/tickers?category=spot&symbol=USDCUSDT"), // USDT price
    ]);

    const btcJson = await btcResp.json();
    const ethJson = await ethResp.json();
    const usdtJson = await usdtResp.json();

    const btc = btcJson.result?.list?.[0]?.lastPrice
      ? parseFloat(btcJson.result.list[0].lastPrice)
      : null;

    const eth = ethJson.result?.list?.[0]?.lastPrice
      ? parseFloat(ethJson.result.list[0].lastPrice)
      : null;

    const usdt = usdtJson.result?.list?.[0]?.lastPrice
      ? 1 / parseFloat(usdtJson.result.list[0].lastPrice)
      : null;

    return { exchange: "Bybit", btc, eth, usdt };
  } catch (err) {
    console.log("Bybit fetch error:", err.message);
    return { exchange: "Bybit", btc: null, eth: null, usdt: null };
  }
}

module.exports = getBybitPrices;
