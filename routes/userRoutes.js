/**
 * User Routes
 *
 * Handles pages for logged-in users.
 */

const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/home', authMiddleware, userController.showHome);

module.exports = router;
