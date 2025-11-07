const db = require('../db');

class Achievement {
  static async findAll() {
    const [rows] = await db.query('SELECT * FROM achievements ORDER BY year DESC');
    return rows;
  }
}

module.exports = Achievement;
