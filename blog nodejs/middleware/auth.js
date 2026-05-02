function requireAuth(req, res, next) {
  if (req.session.user) {
    next();
    return;
  }

  req.flash('error', 'Please login to continue.');
  res.redirect('/login');
}

function guestOnly(req, res, next) {
  if (!req.session.user) {
    next();
    return;
  }

  res.redirect('/');
}

module.exports = { requireAuth, guestOnly };
