const db = require('../db');

class ManufacturingCapability {
  static async findAll() {
    const [rows] = await db.query(
      'SELECT * FROM manufacturing_capabilities ORDER BY category, id ASC'
    );
    return rows;
  }
}

module.exports = ManufacturingCapability;
