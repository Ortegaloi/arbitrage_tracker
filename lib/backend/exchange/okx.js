const { trySymbols } = require('./_utils');
const fetch = require('node-fetch');

async function getPrices() {
  const urlTicker = (instId) => `https://www.okx.com/api/v5/market/ticker?instId=${instId}`;

  try {
    const btcJ = await (await fetch(urlTicker('BTC-USDT'))).json();
    const ethJ = await (await fetch(urlTicker('ETH-USDT'))).json();

    const btc = parseFloat(btcJ.data[0].last);
    const eth = parseFloat(ethJ.data[0].last);

    const usdt = await trySymbols(
      (s) => urlTicker(s),
      ['USDT-USDC', 'USDT-USDT', 'USDT-USDC'],
      (json) => json?.data?.[0]?.last || null
    );

    return { exchange: 'OKX', btc, eth, usdt };
  } catch (err) {
    console.error('OKX error', err.message);
    return { exchange: 'OKX', btc: null, eth: null, usdt: null };
  }
}

module.exports = getPrices;
