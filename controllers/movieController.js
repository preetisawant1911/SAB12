const axios = require('axios');

const OMDB_BASE_URL = 'http://www.omdbapi.com/';

// GET /api/search
async function searchMovies(req, res) {
  const { title } = req.query;

  if (!title) {
    return res.status(400).json({ error: 'Title query parameter is required' });
  }

  try {
    const response = await axios.get(OMDB_BASE_URL, {
      params: {
        s: title,
        apikey: process.env.OMDB_API_KEY,
      },
    });

    return res.json(response.data);
  } catch (error) {
    console.error('Error searching movies:', error.message);
    return res.status(500).json({ error: 'Failed to fetch movie search results' });
  }
}

// GET /api/movies/:id
async function getMovieDetails(req, res) {
  const { id } = req.params;

  try {
    const response = await axios.get(OMDB_BASE_URL, {
      params: {
        i: id,
        apikey: process.env.OMDB_API_KEY,
      },
    });

    return res.json(response.data);
  } catch (error) {
    console.error('Error getting movie details:', error.message);
    return res.status(500).json({ error: 'Failed to fetch movie details' });
  }
}

module.exports = {
  searchMovies,
  getMovieDetails,
};
