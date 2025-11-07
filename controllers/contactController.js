const Contact = require('../models/contactModel');

exports.submitContact = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, Email, and Message are required' });
    }
    await Contact.saveMessage({ name, email, phone, message });
    res.json({ message: 'Message sent successfully!' });
  } catch (err) {
    console.error('Error saving contact message:', err);
    res.status(500).json({ error: 'Failed to send message' });
  }
};
