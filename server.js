const express = require('express');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const NASA_API_KEY = process.env.NASA_API_KEY;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/apod', async (req, res) => {
  if (!NASA_API_KEY) {
    return res.status(500).json({ error: 'NASA API key not configured. Please set the NASA_API_KEY secret.' });
  }

  const { date, start_date, end_date, count, thumbs } = req.query;
  const params = new URLSearchParams({ api_key: NASA_API_KEY });

  if (date) params.set('date', date);
  if (start_date) params.set('start_date', start_date);
  if (end_date) params.set('end_date', end_date);
  if (count) params.set('count', count);
  if (thumbs) params.set('thumbs', thumbs);

  try {
    const response = await fetch(`https://api.nasa.gov/planetary/apod?${params}`);
    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: data.msg || 'NASA API error' });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to reach NASA API' });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`NASA APOD server running on port ${PORT}`);
});
