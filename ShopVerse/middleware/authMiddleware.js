// Middleware to protect routes - user must be logged in
const protect = (req, res, next) => {
  if (req.session && req.session.userId) {
    return next();
  }
  return res.status(401).json({ success: false, message: 'Please login to continue' });
};

module.exports = { protect };
