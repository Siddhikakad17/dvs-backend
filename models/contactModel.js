const db = require('../db');

class Contact {
  static async saveMessage({ name, email, phone, message }) {
    const [result] = await db.query(
      'INSERT INTO contacts (name, email, phone, message) VALUES (?, ?, ?, ?)',
      [name, email, phone, message]
    );
    return result.insertId;
  }
}

module.exports = Contact;
