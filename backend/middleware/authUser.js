// middleware/authUser.js
const jwt = require('jsonwebtoken');

const authUser = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded.user || !decoded.user.id) {
      return res.status(401).json({ msg: 'Invalid user token' });
    }

    req.user = { id: decoded.user.id };
    next();
  } catch (err) {
    console.error('User token verification failed:', err.message);
    res.status(401).json({ msg: 'Token is not valid' });
  }
};

module.exports = authUser;
