const express = require('express');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 8080;
const API_KEY = 'a2991a89c2369d1c287fde4544398a49'; // Substitua pela sua chave da OpenWeatherMap
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

const cities = {
    'sao-paulo': 'São Paulo',
    'damasco': 'Damascus',
    'bangladesh': 'Bangladesh' // Para esta API, usaremos Bangladesh como país para obter um resultado mais genérico
};

app.get('/weather/:city', async (req, res) => {
    const citySlug = req.params.city.toLowerCase();
    const cityName = cities[citySlug];

    if (!cityName) {
        return res.status(404).send('Cidade não encontrada.');
    }

    try {
        const response = await axios.get(API_URL, {
            params: {
                q: cityName,
                appid: API_KEY,
                units: 'metric', // Para obter a temperatura em Celsius
                lang: 'pt_br'
            }
        });

        const weatherData = response.data;

        const result = {
            cidade: weatherData.name,
            temperatura_atual: weatherData.main.temp,
            temperatura_minima: weatherData.main.temp_min,
            temperatura_maxima: weatherData.main.temp_max,
            vento: weatherData.wind.speed
        };

        res.json(result);
    } catch (error) {
        console.error('Erro ao buscar dados de clima:', error.response?.data || error.message);
        res.status(500).send('Erro ao buscar dados de clima.');
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta, ${PORT}`);
});