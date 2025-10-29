const axios = require('axios');

class ApiService {
  static async fetchCountries() {
    try {
      const response = await axios.get(process.env.COUNTRIES_API);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch countries: ${error.message}`);
    }
  }

  static async fetchExchangeRates() {
    try {
      const response = await axios.get(process.env.EXCHANGE_API);
      return response.data.rates;
    } catch (error) {
      throw new Error(`Failed to fetch exchange rates: ${error.message}`);
    }
  }

  static extractCurrencyCode(currencies) {
    if (!currencies || currencies.length === 0) {
      return null;
    }
    // Get the first currency code
    return currencies[0].code;
  }

  static calculateEstimatedGDP(population, exchangeRate) {
    if (!exchangeRate) return 0;
    
    const randomMultiplier = Math.random() * 1000 + 1000;
    return (population * randomMultiplier) / exchangeRate;
  }
}

module.exports = ApiService;