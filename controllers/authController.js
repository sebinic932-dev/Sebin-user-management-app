/**
 * Auth Controller
 *
 * Handles signup, login, and logout for regular users.
 */

const userService = require('../services/UserService');

// Show signup page
const showSignup = (req, res) => {
  if (req.session.user) {
    return res.redirect('/home');
  }
  res.render('signup', { errors: [], formData: {} });
};

// Handle signup form submission
const signup = async (req, res) => {
  const { name, email, password, confirmPassword } = req.body;
  const errors = [];

  // Step 1: Validate fields
  if (!name || !email || !password || !confirmPassword) {
    errors.push('All fields are required');
  }

  if (password && password.length < 6) {
    errors.push('Password must be at least 6 characters');
  }

  if (password !== confirmPassword) {
    errors.push('Passwords do not match');
  }

  if (errors.length > 0) {
    return res.render('signup', {
      errors,
      formData: { name, email }
    });
  }

  try {
    // Step 2: Check if email already exists
    const exists = await userService.emailExists(email);
    if (exists) {
      errors.push('Email already exists. Please use a different email.');
      return res.render('signup', {
        errors,
        formData: { name, email }
      });
    }

    // Step 3 & 4: Hash password and save user
    await userService.createUser({ name, email, password, role: 'user' });

    // Step 5: Redirect to login
    res.redirect('/login');
  } catch (error) {
    errors.push('Something went wrong. Please try again.');
    res.render('signup', { errors, formData: { name, email } });
  }
};

// Show login page
const showLogin = (req, res) => {
  if (req.session.user) {
    return res.redirect('/home');
  }
  res.render('login', { error: null });
};

// Handle login form submission
const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.render('login', { error: 'Invalid email or password' });
  }

  try {
    // Step 1: Find user by email
    const user = await userService.findByEmail(email);

    if (!user) {
      return res.render('login', { error: 'Invalid email or password' });
    }

    // Step 2: Compare password
    const isMatch = await userService.comparePassword(password, user.password);

    if (!isMatch) {
      return res.render('login', { error: 'Invalid email or password' });
    }

    // Step 3: Create session (store user info, NOT the password)
    req.session.user = {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    };

    // Step 4: Redirect based on role
    if (user.role === 'admin') {
      return res.redirect('/admin/dashboard');
    }

    res.redirect('/home');
  } catch (error) {
    res.render('login', { error: 'Invalid email or password' });
  }
};

// Handle logout
const logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
};

module.exports = {
  showSignup,
  signup,
  showLogin,
  login,
  logout
};
