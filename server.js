import express from 'express';
import dotenv from 'dotenv';
import fetch from 'node-fetch'; 

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.static('.'));

app.get('/weather', async (req, res) => {
    const city = req.query.city || 'Hanoi';
    const apiKey = process.env.WEATHER_API_KEY;
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch weather data' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
