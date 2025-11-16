const { trySymbols } = require('./_utils');
const fetch = require('node-fetch');

async function getPrices() {
  const urlLevel1 = (symbol) => `https://api.kucoin.com/api/v1/market/orderbook/level1?symbol=${symbol}`;

  try {
    const btcJ = await (await fetch(urlLevel1('BTC-USDT'))).json();
    const ethJ = await (await fetch(urlLevel1('ETH-USDT'))).json();
    const btc = parseFloat(btcJ.data.price);
    const eth = parseFloat(ethJ.data.price);

    // USDT variants KuCoin: try USDT-USDC or USDT-USDT
    const usdt = await trySymbols(
      (s) => urlLevel1(s),
      ['USDT-USDC', 'USDT-USDT', 'USDT-USDC'],
      (json) => json?.data?.price || null
    );

    return { exchange: 'KuCoin', btc, eth, usdt };
  } catch (err) {
    console.error('KuCoin error', err.message);
    return { exchange: 'KuCoin', btc: null, eth: null, usdt: null };
  }
}

module.exports = getPrices;
