const mysql = require('mysql2/promise');

const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '', // ← your MySQL password
  database: 'dvs_website',
});

module.exports = db;
