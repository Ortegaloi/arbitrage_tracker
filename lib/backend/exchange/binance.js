const fetch = require('node-fetch');
const { trySymbols } = require('./_utils');

async function getPrices(){
    
    const urlFor = (symbol) => `https://api.binance.com/api/v3/ticker/price?symbol=${symbol}`;
    const usdtSymbols = ['USDTUSDC', 'USDTBUSD', 'USDTUSD', 'USDTUSDT'];

    try{
        const btcResp = await fetch(urlFor('BTCUSDT')); 
        const ethResp = await fetch(urlFor('ETHUSDT'));
        const btcJson = await btcResp.json();
        const ethJson = await ethResp.json();
        const btc = parseFloat(btcJson.price);
        const eth = parseFloat(ethJson.price);

        const usdt = await trySymbols(
            (s) => urlFor(s),
            usdtSymbols,
            (json) => json.price || json?.data?.price || null 
        );
        return {exchange: 'Binance', btc, eth, usdt};

    }catch(err){
        console.error('Binance fetch error:', err.message || err);
        return {
            exchange: 'Binance', btc: null, eth: null, usdt: null, error: err.message
        }
    }
}

module.exports = getPrices;