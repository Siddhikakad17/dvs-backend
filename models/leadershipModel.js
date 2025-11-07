const db = require('../db');

class Leadership {
  static async findAll() {
    const [rows] = await db.query('SELECT * FROM leadership ORDER BY display_order ASC');
    return rows;
  }
}

module.exports = Leadership;
