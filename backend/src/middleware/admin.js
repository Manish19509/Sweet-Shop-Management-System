// Middleware to restrict routes to admin users only
// Must be used after the protect middleware
const admin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      error: 'Not authorized to access this route',
    });
  }

  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      error: 'Access denied. Admin privileges required',
    });
  }

  next();
};

module.exports = { admin };

