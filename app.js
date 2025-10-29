const express = require('express');
const cors = require('cors');
require('dotenv').config();

const countryRoutes = require('./routes/countries');
const statusRoutes = require('./routes/status');

const app = express();
const path = require('path');


app.use(cors());
app.use(express.json());

app.use('/cache', express.static(path.join(__dirname, 'cache')));

app.use('/countries', countryRoutes);
app.use('/status', statusRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Country Currency API is running!' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;