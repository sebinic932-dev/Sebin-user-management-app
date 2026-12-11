/**
 * User Controller
 *
 * Handles the home page for logged-in users.
 */

const showHome = (req, res) => {
  res.render('home', { user: req.session.user });
};

module.exports = {
  showHome
};
