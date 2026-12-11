/**
 * Auth Middleware
 *
 * Protects routes that require a logged-in user.
 * If no session exists, redirect to the login page.
 */

const authMiddleware = (req, res, next) => {
  if (req.session && req.session.user) {
    return next();
  }
  res.redirect('/login');
};

module.exports = authMiddleware;
