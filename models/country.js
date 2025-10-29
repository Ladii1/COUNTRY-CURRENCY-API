const db = require('../config/database');

class Country {
  static async findAll(filters = {}) {
    let query = 'SELECT * FROM countries WHERE 1=1';
    const params = [];

    if (filters.region) {
      query += ' AND region = ?';
      params.push(filters.region);
    }

    if (filters.currency) {
      query += ' AND currency_code = ?';
      params.push(filters.currency);
    }

    if (filters.sort) {
      switch (filters.sort) {
        case 'gdp_desc':
          query += ' ORDER BY estimated_gdp DESC';
          break;
        case 'gdp_asc':
          query += ' ORDER BY estimated_gdp ASC';
          break;
        case 'population_desc':
          query += ' ORDER BY population DESC';
          break;
        case 'population_asc':
          query += ' ORDER BY population ASC';
          break;
      }
    }

    return new Promise((resolve, reject) => {
      db.query(query, params, (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  }

  static async findByName(name) {
    return new Promise((resolve, reject) => {
      db.query(
        'SELECT * FROM countries WHERE LOWER(name) = LOWER(?)',
        [name],
        (err, results) => {
          if (err) reject(err);
          else resolve(results[0]);
        }
      );
    });
  }

  // Create or update country
  static async upsert(countryData) {
    const query = `
      INSERT INTO countries 
      (name, capital, region, population, currency_code, exchange_rate, estimated_gdp, flag_url) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
      capital = VALUES(capital),
      region = VALUES(region),
      population = VALUES(population),
      currency_code = VALUES(currency_code),
      exchange_rate = VALUES(exchange_rate),
      estimated_gdp = VALUES(estimated_gdp),
      flag_url = VALUES(flag_url),
      last_refreshed_at = CURRENT_TIMESTAMP
    `;

    const params = [
      countryData.name,
      countryData.capital,
      countryData.region,
      countryData.population,
      countryData.currency_code,
      countryData.exchange_rate,
      countryData.estimated_gdp,
      countryData.flag_url
    ];

    return new Promise((resolve, reject) => {
      db.query(query, params, (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  }

  // Delete country by name
  static async deleteByName(name) {
    return new Promise((resolve, reject) => {
      db.query(
        'DELETE FROM countries WHERE LOWER(name) = LOWER(?)',
        [name],
        (err, results) => {
          if (err) reject(err);
          else resolve(results);
        }
      );
    });
  }

  // Get total count and last refresh
  static async getStatus() {
    return new Promise((resolve, reject) => {
      db.query(
        `SELECT 
          COUNT(*) as total_countries,
          MAX(last_refreshed_at) as last_refreshed_at
         FROM countries`,
        (err, results) => {
          if (err) reject(err);
          else resolve(results[0]);
        }
      );
    });
  }
}

module.exports = Country;