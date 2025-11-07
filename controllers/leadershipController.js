const Leadership = require('../models/leadershipModel');

exports.getLeadership = async (req, res) => {
  try {
    const leaders = await Leadership.findAll();
    res.json(leaders);
  } catch (err) {
    console.error('Error fetching leadership data:', err);
    res.status(500).json({ error: 'Failed to fetch leadership data' });
  }
};
