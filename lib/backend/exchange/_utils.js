const fetch = require('node-fetch');

async function trySymbols(baseUrl, symbols, extractPrice){
    for(const s of symbols){
        try {
            
        const resp = await fetch(baseUrl(s));
        if(!resp.ok) continue;
        const json = await resp.json(); 
        const price = extractPrice(json);
        if(price != null && !isNaN(price)) return parseFloat(price);

        }catch(err){
            //ignore
        }

    }

     return null; 
}

module.exports = {trySymbols};