/**
 * Admin Controller
 *
 * Handles admin login, dashboard, and user CRUD operations.
 */

const userService = require('../services/UserService');

// Show admin login page
const showAdminLogin = (req, res) => {
  if (req.session.user && req.session.user.role === 'admin') {
    return res.redirect('/admin/dashboard');
  }
  res.render('admin/login', { error: null });
};

// Handle admin login
const adminLogin = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.render('admin/login', { error: 'Invalid email or password' });
  }

  try {
    const user = await userService.findByEmail(email);

    if (!user || user.role !== 'admin') {
      return res.render('admin/login', { error: 'Invalid email or password' });
    }

    const isMatch = await userService.comparePassword(password, user.password);

    if (!isMatch) {
      return res.render('admin/login', { error: 'Invalid email or password' });
    }

    req.session.user = {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    };

    res.redirect('/admin/dashboard');
  } catch (error) {
    res.render('admin/login', { error: 'Invalid email or password' });
  }
};

// Admin logout
const adminLogout = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/admin/login');
  });
};

// Show admin dashboard
const showDashboard = (req, res) => {
  res.render('admin/dashboard', { user: req.session.user });
};

// List all users (with optional search)
const listUsers = async (req, res) => {
  try {
    const search = req.query.search || '';
    const users = await userService.getUsers(search);
    res.render('admin/users', {
      users,
      search,
      user: req.session.user
    });
  } catch (error) {
    res.status(500).send('Error loading users');
  }
};

// Show create user form
const showCreateUser = (req, res) => {
  res.render('admin/create-user', {
    errors: [],
    formData: {},
    user: req.session.user
  });
};

// Handle create user
const createUser = async (req, res) => {
  const { name, email, password, role } = req.body;
  const errors = [];

  if (!name || !email || !password || !role) {
    errors.push('All fields are required');
  }

  if (password && password.length < 6) {
    errors.push('Password must be at least 6 characters');
  }

  if (errors.length > 0) {
    return res.render('admin/create-user', {
      errors,
      formData: { name, email, role },
      user: req.session.user
    });
  }

  try {
    const exists = await userService.emailExists(email);
    if (exists) {
      errors.push('Email already exists');
      return res.render('admin/create-user', {
        errors,
        formData: { name, email, role },
        user: req.session.user
      });
    }

    await userService.createUser({ name, email, password, role });
    res.redirect('/admin/users');
  } catch (error) {
    errors.push('Something went wrong. Please try again.');
    res.render('admin/create-user', {
      errors,
      formData: { name, email, role },
      user: req.session.user
    });
  }
};

// Show edit user form
const showEditUser = async (req, res) => {
  try {
    const editUser = await userService.getUser(req.params.id);
    if (!editUser) {
      return res.status(404).send('User not found');
    }
    res.render('admin/edit-user', {
      editUser,
      errors: [],
      user: req.session.user
    });
  } catch (error) {
    res.status(500).send('Error loading user');
  }
};

// Handle edit user
const editUser = async (req, res) => {
  const { name, email, role, password } = req.body;
  const errors = [];

  if (!name || !email || !role) {
    errors.push('Name, email, and role are required');
  }

  if (password && password.length > 0 && password.length < 6) {
    errors.push('Password must be at least 6 characters');
  }

  if (errors.length > 0) {
    const editUser = await userService.getUser(req.params.id);
    return res.render('admin/edit-user', {
      editUser,
      errors,
      user: req.session.user
    });
  }

  try {
    await userService.updateUser(req.params.id, { name, email, role, password });
    res.redirect('/admin/users');
  } catch (error) {
    const editUser = await userService.getUser(req.params.id);
    res.render('admin/edit-user', {
      editUser,
      errors: ['Something went wrong. Please try again.'],
      user: req.session.user
    });
  }
};

// Show delete confirmation
const showDeleteUser = async (req, res) => {
  try {
    const deleteUser = await userService.getUser(req.params.id);
    if (!deleteUser) {
      return res.status(404).send('User not found');
    }
    res.render('admin/delete-user', {
      deleteUser,
      user: req.session.user
    });
  } catch (error) {
    res.status(500).send('Error loading user');
  }
};

// Handle delete user
const deleteUser = async (req, res) => {
  try {
    await userService.deleteUser(req.params.id);
    res.redirect('/admin/users');
  } catch (error) {
    res.status(500).send('Error deleting user');
  }
};

module.exports = {
  showAdminLogin,
  adminLogin,
  adminLogout,
  showDashboard,
  listUsers,
  showCreateUser,
  createUser,
  showEditUser,
  editUser,
  showDeleteUser,
  deleteUser
};
