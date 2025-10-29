const express = require('express');
const router = express.Router();
const Country = require('../models/country');

router.get('/', async (req, res) => {
  try {
    const status = await Country.getStatus();
    
    res.json({
      total_countries: status.total_countries,
      last_refreshed_at: status.last_refreshed_at
    });
  } catch (error) {
    console.error('Status error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;