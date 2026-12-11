/**
 * Logger Middleware
 *
 * Logs every incoming request to the console.
 * Example output: GET /login
 */

const loggerMiddleware = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
};

module.exports = loggerMiddleware;
