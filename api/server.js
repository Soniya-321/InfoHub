// server.js

const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config(); 

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());

// --- API ENDPOINTS ---

// Quote API endpoint (using Quotable API)
app.get('/api/quote', async (req, res) => {
  try {
    const response = await axios.get('https://zenquotes.io/api/random');
    const quote = response.data[0];
    res.json({
      text: quote.q,
      author: quote.a
    });
  } catch (error) {
    console.error('Quote API Error:', error.response ? error.response.data : error.message);
    res.status(500).json({ error: "Could not fetch quote data." });
  }
});

// Weather API endpoint (requires 'city' parameter)
app.get('/api/weather', async (req, res) => {
  try {
    const { city } = req.query;

    if (!city) {
      return res.status(400).json({ error: "City parameter is required. Example: /api/weather?city=London" });
    }

    const apiKey = process.env.WEATHER_API_KEY;
    
    if (!apiKey) {
      return res.status(500).json({ error: "Weather API key is not configured on the server." });
    }
    
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    console.log(response.data);
    
    const weatherData = {
      city: response.data.name,
      temperature: Math.round(response.data.main.temp),
      condition: response.data.weather[0].description,
      icon: response.data.weather[0].icon,
      humidity: response.data.main.humidity,
      windSpeed: response.data.wind.speed
    };
    
    res.json(weatherData);
  } catch (error) {
    console.error('Weather API Error:', error.response ? error.response.data : error.message);
    if (error.response && error.response.status === 404) {
        res.status(404).json({ error: "City not found. Please check the spelling." });
    } else {
        res.status(500).json({ error: "Could not fetch weather data." });
    }
  }
});

// Currency API endpoint (simplified: INR to USD/EUR)
app.get('/api/currency', async (req, res) => {
  try {
    const amount = parseFloat(req.query.amount) || 100;
    
    const apiKey = process.env.CURRENCY_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: "Currency API key is not configured on the server." });
    }
    
    const response = await axios.get(
      `https://v6.exchangerate-api.com/v6/${apiKey}/latest/INR`
    );
    
    const conversionRates = response.data.conversion_rates;
    
    const conversionData = {
      usd: (amount * conversionRates.USD).toFixed(2),
      eur: (amount * conversionRates.EUR).toFixed(2)
    };
    
    res.json(conversionData);
  } catch (error) {
    console.error('Currency API Error:', error.response ? error.response.data : error.message);
    res.status(500).json({ error: "Could not fetch currency data." });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});