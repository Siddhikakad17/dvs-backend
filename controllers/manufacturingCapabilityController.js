const ManufacturingCapability = require('../models/manufacturingCapabilityModel');

exports.getCapabilities = async (req, res) => {
  try {
    const capabilities = await ManufacturingCapability.findAll();
    res.json(capabilities);
  } catch (err) {
    console.error('Error fetching manufacturing data:', err);
    res.status(500).json({ error: 'Failed to fetch manufacturing data' });
  }
};
