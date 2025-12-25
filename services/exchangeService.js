const axios = require('axios');

const EXCHANGE_API_KEY = "1234567890abcdef12345678"; 

async function getExchangeRates(currency) {
    try {
        const res = await axios.get(`https://v6.exchangerate-api.com/v6/${EXCHANGE_API_KEY}/latest/${currency}`);
        const rates = res.data.conversion_rates;
        return { base: currency, USD: rates.USD, KZT: rates.KZT };
    } catch (err) {
        console.error(err);
        return { base: currency, USD: "N/A", KZT: "N/A" };
    }
}

module.exports = { getExchangeRates };
