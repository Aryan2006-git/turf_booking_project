const express = require('express');
const Owner = require('../models/Owner');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Booking = require('../models/Booking');
const authOwner  = require('../middleware/authOwner');
const upload = require('../middleware/upload'); // ✅ Import the upload middleware


// ✅ Register Owner
// router.post("/register", async (req, res) => {
//   const {
//     name,
//     email,
//     password,
//     contact,
//     turfName,
//     location,
//     startTime,
//     endTime,
//     rates,
//     advance,
//     sportsAvailable,
//     images,
//     equipment
//   } = req.body;

//   console.log(req.body);

//   try {
//     let owner = await Owner.findOne({ email });
//     if (owner) return res.status(400).json({ msg: 'Owner already exists' });

//     owner = new Owner({
//       name,
//       email,
//       password: await bcrypt.hash(password, 10),
//       contact,
//       turfName,
//       location,
//       startTime,
//       endTime,
//       rates,
//       advance,
//       sportsAvailable,
//       images,
//       equipment
//     });

//     await owner.save();

//     const token = jwt.sign({ owner: { id: owner._id } }, process.env.JWT_SECRET);
//     res.json({ token });

//   } catch (err) {
//     console.error('Registration error:', err);
//     res.status(500).json({ msg: 'Server error', error: err.message });
//   }
// });
router.post('/register', upload.array('images', 5), async (req, res) => {
  const {
    name,
    email,
    password,
    contact,
    turfName,
    location,
    startTime,
    endTime,
    rates,
    advance,
    sportsAvailable,
    equipment
  } = req.body;

  console.log('Body:', req.body);
  console.log('Files:', req.files);

  try {
    let owner = await Owner.findOne({ email });
    if (owner) return res.status(400).json({ msg: 'Owner already exists' });

    // Map uploaded image paths
    const imagePaths = req.files.map(file => `/uploads/turfImages/${file.filename}`);

    owner = new Owner({
      name,
      email,
      password: await bcrypt.hash(password, 10),
      contact,
      turfName,
      location,
      startTime,
      endTime,
      rates,
      advance: advance === 'true', // Convert from string to boolean if needed
      sportsAvailable: JSON.parse(sportsAvailable), // assuming it's sent as a JSON string
      images: imagePaths,
      equipment
    });

    await owner.save();

    const token = jwt.sign({ owner: { id: owner._id } }, process.env.JWT_SECRET);
    res.json({ token });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});


// ✅ Login Owner
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const owner = await Owner.findOne({ email });
    if (!owner) return res.status(400).json({ msg: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, owner.password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

    const token = jwt.sign({ owner: { id: owner._id } }, process.env.JWT_SECRET);
    res.json({ token });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).send('Server error');
  }
});

// ✅ Owner Dashboard
router.get('/dashboard', authOwner, async (req, res) => {
  try {
    const owner = await Owner.findById(req.owner.id);
    if (!owner) return res.status(404).json({ msg: 'Owner not found' });

    const today = new Date().toISOString().split('T')[0];

    // Match bookings by turfName
    const bookings = await Booking.find({
      turfName: owner.turfName,
      date: today
    }).populate('user', 'name email'); // Populate user name/email

    res.json({ owner, bookings });
  } catch (err) {
    console.error('Dashboard error:', err);
    res.status(500).send('Server error');
  }
});

module.exports = router;
