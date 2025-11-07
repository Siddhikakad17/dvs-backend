const express = require('express');
const router = express.Router();
const controller = require('../controllers/manufacturingCapabilityController');

router.get('/', controller.getCapabilities);

module.exports = router;
