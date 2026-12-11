/**
 * Admin Middleware
 *
 * Protects admin-only routes.
 * User must be logged in AND have role "admin".
 * Returns 403 Forbidden if not an admin.
 */

const adminMiddleware = (req, res, next) => {
  if (req.session && req.session.user && req.session.user.role === 'admin') {
    return next();
  }
  res.status(403).send('403 Forbidden - Admin access required');
};

module.exports = adminMiddleware;
