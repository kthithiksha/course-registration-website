const express = require('express');
const router = express.Router();
const { registerCourse } = require('../controllers/registrationController');

// Map endpoints
router.post('/register', registerCourse);

module.exports = router;
