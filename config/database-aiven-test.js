const mysql = require('mysql2');
require('dotenv').config();

console.log('🔧 Testing Aiven connection...');
console.log('Host:', process.env.DB_HOST);
console.log('Database:', process.env.DB_NAME);

// Aiven requires SSL
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 12363,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: {
    rejectUnauthorized: false
  },
  connectTimeout: 60000,
  acquireTimeout: 60000,
  timeout: 60000
});

connection.connect((err) => {
  if (err) {
    console.error('❌ Aiven connection failed:', err.message);
    console.log('💡 Troubleshooting tips:');
    console.log('1. Check if Aiven service is running');
    console.log('2. Verify credentials in .env file');
    console.log('3. Check if your IP is whitelisted in Aiven');
    process.exit(1);
  } else {
    console.log('✅ Connected to Aiven MySQL successfully!');
    
    // Test basic query
    connection.query('SELECT 1 + 1 AS result', (err, results) => {
      if (err) {
        console.error('❌ Query test failed:', err);
      } else {
        console.log('✅ Basic query test passed:', results[0]);
      }
      connection.end();
    });
  }
});

module.exports = connection;