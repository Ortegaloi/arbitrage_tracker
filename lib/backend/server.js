const express = require('express');
const cors = require('cors');

const getBinance = require('./exchange/binance');
const getKucoin = require('./exchange/kucoin');
const getOkx = require('./exchange/okx');
const getBybit = require('./exchange/bybit');
const compareAll = require('./compare');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/arbitrage', async (req, res) => {
  try {
    const results = await Promise.all([
      getBinance(),
      getKucoin(),
      getOkx(),
      getBybit()
    ]);

    const opportunities = compareAll(results);

    res.json({
      timestamp: new Date().toISOString(),
      prices: results,
      opportunities: {
        topBtc: opportunities.btc.slice(0, 10),
        topEth: opportunities.eth.slice(0, 10),
        topUsdt: opportunities.usdt.slice(0, 10)
      }
    });
  } catch (err) {
    console.error('Server error', err.message);
    res.status(500).json({ error: err.message || 'Unknown error' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
