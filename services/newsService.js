const axios = require('axios');

const NEWS_API_KEY = "1234567890abcdef12345678";

async function getNews(country) {
    try {
        const res = await axios.get(`https://newsapi.org/v2/everything?q=${country}&language=en&pageSize=5&apiKey=${NEWS_API_KEY}`);
        return res.data.articles.map(a => ({
            title: a.title,
            description: a.description,
            url: a.url,
            image: a.urlToImage
        }));
    } catch (err) {
        console.error(err);
        return [];
    }
}

module.exports = { getNews };
