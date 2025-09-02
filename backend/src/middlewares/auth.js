const jwt = require('jsonwebtoken');
require('dotenv').config();

// Middleware to authenticate user by verifying JWT token
const authenticate = (req, res, next) => {
  // Extract token from Authorization header (format: "Bearer <token>")
  const authHeader = req.header('Authorization');
  const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  try {
    // Verify token using secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // Attach decoded user info (e.g., id, role) to request object
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Token is not valid' });
  }
};

// Middleware to authorize user based on role(s)
const authorize = (roles = []) => {
  // Allow passing a single role as string
  if (typeof roles === 'string') roles = [roles];

  return (req, res, next) => {
    // Check if user's role is included in allowed roles
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden: Insufficient rights' });
    }
    next();
  };
};

module.exports = { authenticate, authorize };