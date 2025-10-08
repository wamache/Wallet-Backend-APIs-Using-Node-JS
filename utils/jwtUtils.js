// src/utils/jwtUtils.js

const jwt = require('jsonwebtoken');

const SECRET_KEY = process.env.JWT_SECRET || 'your_jwt_secret';
const EXPIRES_IN = '1h';

function generateToken(userId) {
  return jwt.sign({ userId }, SECRET_KEY, { expiresIn: EXPIRES_IN });
}

function verifyToken(token) {
  return jwt.verify(token, SECRET_KEY);
}

module.exports = { generateToken, verifyToken };
