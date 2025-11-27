const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const TimeSlot = require('../models/TimeSlot');
const auth = require('../middleware/auth');
const router = express.Router();

// Admin registration
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  try {
    let admin = await Admin.findOne({ email });
    if (admin) return res.status(400).json({ msg: 'Admin already exists' });

    admin = new Admin({
      name,
      email,
      password: await bcrypt.hash(password, 10),
    });

    await admin.save();

    const token = jwt.sign({ user: { id: admin._id } }, process.env.JWT_SECRET);
    res.json({ token });
  } catch (err) {
    console.error('Admin registration error:', err);
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

// Admin login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(400).json({ msg: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

    const token = jwt.sign({ user: { id: admin._id } }, process.env.JWT_SECRET);
    res.json({ token });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Create a timeslot (protected)
router.post('/slots', auth, async (req, res) => {
  const { date, startTime, endTime } = req.body;
  try {
    const slot = new TimeSlot({ date, startTime, endTime });
    await slot.save();
    res.json(slot);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Get all timeslots (protected)
router.get('/slots', auth, async (req, res) => {
  try {
    const slots = await TimeSlot.find();
    res.json(slots);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;
