const app = require('./app'); // Impor aplikasi dari app.js
require('dotenv').config();   // Muat environment variables

const port = process.env.PORT || 5000; // Tentukan port

// Nyalakan server di sini
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});