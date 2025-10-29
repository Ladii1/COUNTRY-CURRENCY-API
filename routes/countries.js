const express = require('express');
const router = express.Router();
const Country = require('../models/country');
const ApiService = require('../utils/apiService');
const ImageGenerator = require('../utils/imageGenerator');
const fs = require('fs').promises;
const path = require('path');

router.post('/refresh', async (req, res) => {
  try {
    console.log('Starting data refresh...');
    
    const [countriesData, exchangeRates] = await Promise.all([
      ApiService.fetchCountries(),
      ApiService.fetchExchangeRates()
    ]);

    console.log(`Fetched ${countriesData.length} countries`);

    // Process each country
    for (const countryData of countriesData) {
      const currencyCode = ApiService.extractCurrencyCode(countryData.currencies);
      const exchangeRate = currencyCode ? exchangeRates[currencyCode] : null;
      
      const country = {
        name: countryData.name,
        capital: countryData.capital || null,
        region: countryData.region || null,
        population: countryData.population,
        currency_code: currencyCode,
        exchange_rate: exchangeRate,
        estimated_gdp: ApiService.calculateEstimatedGDP(countryData.population, exchangeRate),
        flag_url: countryData.flag
      };

      await Country.upsert(country);
    }

    console.log('Data refresh completed successfully');

    await generateSummaryImage();

    res.json({ 
      message: 'Data refreshed successfully', 
      countries_processed: countriesData.length 
    });

  } catch (error) {
    console.error('Refresh error:', error);
    
    if (error.message.includes('Failed to fetch')) {
      return res.status(503).json({ 
        error: 'External data source unavailable',
        details: error.message
      });
    }
    
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/', async (req, res) => {
  try {
    const filters = {};
    
    if (req.query.region) filters.region = req.query.region;
    if (req.query.currency) filters.currency = req.query.currency;
    if (req.query.sort) filters.sort = req.query.sort;

    const countries = await Country.findAll(filters);
    
    res.json(countries);
  } catch (error) {
    console.error('Get countries error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/image', async (req, res) => {
  try {
    const imagePath = path.join(__dirname, '../cache/summary.png');
    
    try {
      await fs.access(imagePath);
      res.type('png');
      res.sendFile(imagePath);
    } catch (error) {
      res.status(404).json({ error: 'Summary image not found' });
    }
  } catch (error) {
    console.error('Image serve error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});


router.get('/:name', async (req, res) => {
  try {
    const country = await Country.findByName(req.params.name);
    
    if (!country) {
      return res.status(404).json({ error: 'Country not found' });
    }
    
    res.json(country);
  } catch (error) {
    console.error('Get country error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/:name', async (req, res) => {
  try {
    const result = await Country.deleteByName(req.params.name);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Country not found' });
    }
    
    res.json({ message: 'Country deleted successfully' });
  } catch (error) {
    console.error('Delete country error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/image', async (req, res) => {
  try {
    const imagePath = path.join(__dirname, '../cache/summary.png');
    
    try {
      await fs.access(imagePath);
      res.type('png');
      res.sendFile(imagePath);
    } catch (error) {
      res.status(404).json({ error: 'Summary image not found' });
    }
  } catch (error) {
    console.error('Image serve error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

async function generateSummaryImage() {
  try {
    const status = await Country.getStatus();
    const topCountries = await Country.findAll({ sort: 'gdp_desc' });
    
    const imageBuffer = ImageGenerator.generateSummaryImage(
      status, 
      topCountries.slice(0, 5)
    );
    
    const cacheDir = path.join(__dirname, '../cache');
    await fs.mkdir(cacheDir, { recursive: true });
    await fs.writeFile(path.join(cacheDir, 'summary.png'), imageBuffer);
    
    console.log('Summary image generated successfully');
  } catch (error) {
    console.error('Image generation error:', error);
  }
}

module.exports = router;