var express = require('express');
var router = express.Router();

require('dotenv').config();

const API_KEY = process.env.TMDB_API_KEY;

router.get('/movies', async function (req, res) {
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}`
    );

    const data = await response.json();

    // 👇 format demandé : { movies: [...] }
    res.json({ movies: data.results });
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

module.exports = router;