// middleware/authOwner.js
const jwt = require('jsonwebtoken');

const authOwner = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded.owner || !decoded.owner.id) {
      return res.status(401).json({ msg: 'Invalid owner token' });
    }

    req.owner = { id: decoded.owner.id };
    next();
  } catch (err) {
    console.error('Owner token verification failed:', err.message);
    res.status(401).json({ msg: 'Token is not valid' });
  }
};

module.exports = authOwner;
