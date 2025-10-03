// middleware/auth.js
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();
const SECRET = process.env.JWT_SECRET || 'secret';

function authMiddleware(req, res, next){
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).json({error: 'No token'});
  const [type, token] = auth.split(' ');
  if(type !== 'Bearer' || !token) return res.status(401).json({error: 'Invalid token'});
  try {
    const payload = jwt.verify(token, SECRET);
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({error: 'Invalid token'});
  }
}

function adminOnly(req, res, next) {
  if(!req.user) return res.status(401).json({error:'No user'});
  if(req.user.role !== 'admin') return res.status(403).json({error:'Admin only'});
  next();
}

module.exports = { authMiddleware, adminOnly };
