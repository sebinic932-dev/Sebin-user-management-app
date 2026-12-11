/**
 * Admin Routes
 *
 * Handles admin login, dashboard, and user management (CRUD).
 */

const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const adminMiddleware = require('../middleware/adminMiddleware');

// Public admin routes (no auth required)
router.get('/login', adminController.showAdminLogin);
router.post('/login', adminController.adminLogin);

// Protected admin routes (admin only)
router.get('/logout', adminMiddleware, adminController.adminLogout);
router.get('/dashboard', adminMiddleware, adminController.showDashboard);
router.get('/users', adminMiddleware, adminController.listUsers);
router.get('/users/create', adminMiddleware, adminController.showCreateUser);
router.post('/users/create', adminMiddleware, adminController.createUser);
router.get('/users/:id/edit', adminMiddleware, adminController.showEditUser);
router.post('/users/:id/edit', adminMiddleware, adminController.editUser);
router.get('/users/:id/delete', adminMiddleware, adminController.showDeleteUser);
router.post('/users/:id/delete', adminMiddleware, adminController.deleteUser);

module.exports = router;
