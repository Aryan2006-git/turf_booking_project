const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Booking = require('../models/Booking');
const authUser = require('../middleware/authUser');
const router = express.Router();

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  console.log('Register request body:', req.body);
  try {
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: 'User already exists' });
    user = new User({ name, email, password: await bcrypt.hash(password, 10)});
    await user.save();
    const token = jwt.sign({ user: { id: user._id } }, process.env.JWT_SECRET);
    res.json({ token });
  } catch (err) {
    console.error('Registration error:', err);  
  res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: 'Invalid credentials' });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });
    const token = jwt.sign({ user: { id: user._id } }, process.env.JWT_SECRET);
    res.json({ token });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

router.get('/bookings', authUser, async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user.id }).populate('slotId');
    res.json(bookings);
  } catch (err) {
    res.status(500).send('Server error');
  }
});



module.exports = router;
