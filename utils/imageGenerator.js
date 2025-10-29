const { createCanvas } = require('canvas');

class ImageGenerator {
  static generateSummaryImage(statusData, topCountries) {
    const width = 600;
    const height = 400;
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = '#333';
    ctx.font = 'bold 24px Arial';
    ctx.fillText('Country Data Summary', 50, 50);

    ctx.font = '16px Arial';
    ctx.fillText(`Total Countries: ${statusData.total_countries}`, 50, 100);
    ctx.fillText(`Last Refreshed: ${new Date(statusData.last_refreshed_at).toLocaleString()}`, 50, 130);

    ctx.font = 'bold 18px Arial';
    ctx.fillText('Top 5 Countries by GDP:', 50, 180);

    ctx.font = '14px Arial';
    topCountries.forEach((country, index) => {
      const yPos = 210 + (index * 25);
      ctx.fillText(`${index + 1}. ${country.name}: $${country.estimated_gdp.toLocaleString()}`, 70, yPos);
    });

    ctx.font = '12px Arial';
    ctx.fillStyle = '#666';
    ctx.fillText(`Generated on: ${new Date().toLocaleString()}`, 50, height - 20);

    return canvas.toBuffer('image/png');
  }
}

module.exports = ImageGenerator;