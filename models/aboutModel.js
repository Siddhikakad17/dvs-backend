const db = require('../db');

class About {
  static async getSections() {
    const [rows] = await db.query('SELECT * FROM about ORDER BY display_order ASC');
    return rows;
  }
}

module.exports = About;
