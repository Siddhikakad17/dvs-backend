const Achievement = require('../models/achievementModel');

exports.getAllAchievements = async (req, res) => {
  try {
    const data = await Achievement.findAll();
    res.json(data);
  } catch (err) {
    console.error('Error fetching achievements:', err);
    res.status(500).json({ error: 'Failed to fetch achievements' });
  }
};
