const About = require('../models/aboutModel');

exports.getAboutSections = async (req, res) => {
  try {
    const sections = await About.getSections();
    res.json(sections);
  } catch (err) {
    console.error('Error fetching about sections:', err);
    res.status(500).json({ error: 'Failed to fetch about sections' });
  }
};

