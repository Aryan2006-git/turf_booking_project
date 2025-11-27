const express = require('express');
const router = express.Router();
const Owner = require('../models/Owner'); // or Turf model if you have a separate one

// Public route - fetch all turfs
router.get('/all-turfs', async (req, res) => {
  try {
    const turfs = await Owner.find().select('-password')// remove sensitive info
    res.json(turfs);
  } catch (err) {
    console.error('Error fetching turfs:', err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
