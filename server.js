const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const { getRandomUser } = require('./services/randomUserService');
const { getCountry } = require('./services/countryService');
const { getExchangeRates } = require('./services/exchangeService');
const { getNews } = require('./services/newsService');

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.post('/calculate-bmi', (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);

    if (weight <= 0 || height <= 0 || isNaN(weight) || isNaN(height)) {
        return res.send(`
            <h2>Invalid input</h2>
            <p>Please enter positive numbers for weight and height.</p>
            <a href="/">Go Back</a>
        `);
    }

    const bmi = weight / (height * height);
    let category = '';
    let color = '';

    if (bmi < 18.5) { category = 'Underweight'; color = 'blue'; }
    else if (bmi < 24.9) { category = 'Normal weight'; color = 'green'; }
    else if (bmi < 29.9) { category = 'Overweight'; color = 'orange'; }
    else { category = 'Obese'; color = 'red'; }

    res.send(`
        <html>
        <head><link rel="stylesheet" href="/style.css"></head>
        <body>
            <div class="container">
                <h1>BMI Result</h1>
                <p>Your BMI is <strong>${bmi.toFixed(2)}</strong></p>
                <p style="color:${color}; font-size:20px;">
                    Category: <strong>${category}</strong>
                </p>
                <a href="/">Calculate Again</a>
            </div>
        </body>
        </html>
    `);
});

app.get('/api/user', async (req, res) => {
    console.log('API /api/user called');
    try {
        const user = await getRandomUser();
        console.log('User:', user);
        const country = await getCountry(user.country);
        console.log('Country:', country);
        const exchange = await getExchangeRates(country.currency || 'USD');
        console.log('Exchange:', exchange);
        const news = await getNews(user.country || country.name);
        console.log('News:', news);

        res.json({ user, country, exchange, news });
    } catch (err) {
        console.error(err); 
        res.status(500).json({ error: 'Something went wrong' });
    }
});
