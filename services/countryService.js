const axios = require('axios');

async function getCountry(name) {
    const res = await axios.get(`https://restcountries.com/v3.1/name/${name}`);
    const data = res.data[0];
    return {
        name: data.name.common,
        capital: data.capital ? data.capital[0] : "N/A",
        languages: data.languages ? Object.values(data.languages).join(', ') : "N/A",
        currency: data.currencies ? Object.keys(data.currencies)[0] : "N/A",
        flag: data.flags ? data.flags.png : ""
    };
}

module.exports = { getCountry };
