const db = require('../db');

class Product {
  static async findAll() {
    const [rows] = await db.query('SELECT * FROM products ORDER BY created_at DESC');
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [id]);
    return rows[0];
  }
}

module.exports = Product;
