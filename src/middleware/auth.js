// src/middleware/auth.js
const jwt = require('jsonwebtoken');
const prisma = require('../config');

const protect = async (req, res, next) => {
  try {
    // 1) Get token from header
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({ message: 'No token, authorization denied' });
    }

    // 2) Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3) Find user in DB, excluding password
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { id: true, email: true, createdAt: true } // Explicitly select fields to return
    });

    if (!user) {
      return res.status(401).json({ message: 'Token is not valid' });
    }

    // 4) Attach user to request object
    req.user = user;
    next();

  } catch (error) {
    console.error('Auth middleware error:', error);
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ message: 'Token is not valid' });
    }
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token has expired' });
    }
    res.status(500).json({ message: 'Server error in authentication' });
  }
};

module.exports = protect;