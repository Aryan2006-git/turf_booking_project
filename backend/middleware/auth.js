// const jwt = require('jsonwebtoken');

// const authMiddleware = function (req, res, next) {
//   const authHeader = req.headers.authorization;

//   // Token should be in format: "Bearer <token>"
//   if (!authHeader || !authHeader.startsWith('Bearer ')) {
//     return res.status(401).json({ msg: 'No token, authorization denied' });
//   }

//   const token = authHeader.split(' ')[1]; // Extract token after 'Bearer'

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = decoded.user;
//     next();
//   } catch (err) {
//     console.error('Token verification failed:', err);
//     res.status(401).json({ msg: 'Token is not valid' });
//   }
// };
// module.exports = authMiddleware;
// const jwt = require('jsonwebtoken');

// const authMiddleware = function (req, res, next) {
//   const authHeader = req.headers.authorization;

//   if (!authHeader || !authHeader.startsWith('Bearer ')) {
//     return res.status(401).json({ msg: 'No token, authorization denied' });
//   }

//   const token = authHeader.split(' ')[1];

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     console.log("Decoded token:", decoded); // 👈 Add this

//     // Normalize structure so controllers can always use req.user.id
//     if (decoded.owner) {
//       req.user = { id: decoded.owner }; // 👈 Consistent shape
//     } else if (decoded.user) {
//       req.user = { id: decoded.user }; // 👈 Consistent shape
//     } else {
//       return res.status(401).json({ msg: 'Invalid token structure' });
//     }

//     console.log("req.user:", req.user); // 👈 Confirm structure
//     next();
//   } catch (err) {
//     console.error('Token verification failed:', err);
//     res.status(401).json({ msg: 'Token is not valid' });
//   }
// };

// module.exports = authMiddleware;
const jwt = require('jsonwebtoken');

const authMiddleware = function (req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.owner) {
      req.user = { id: decoded.owner.id || decoded.owner };  // supports both formats
    } else if (decoded.user) {
      req.user = { id: decoded.user.id || decoded.user };
    } else {
      return res.status(401).json({ msg: 'Invalid token structure' });
    }

    next();
  } catch (err) {
    console.error('Token verification failed:', err);
    res.status(401).json({ msg: 'Token is not valid' });
  }
};

module.exports = authMiddleware;
