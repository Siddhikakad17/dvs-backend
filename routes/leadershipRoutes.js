const express = require('express');
const router = express.Router();
const controller = require('../controllers/leadershipController');

router.get('/', controller.getLeadership);

module.exports = router;
