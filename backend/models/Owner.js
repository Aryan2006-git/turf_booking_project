// models/Owner.js
const mongoose = require('mongoose');


const ownerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  contact: { type: String, required: true },

  turfName: { type: String, required: true },
  location: { type: String, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },

  rates: { type: String, required: true },
  advance: { type: Boolean, default: false },

  sportsAvailable: [String],
  images: [String], // Store image URLs or paths,
  equipment: {
    type: String,
    enum: ['Provided by Turf', 'Carry Your Own'],
    default: 'Carry Your Own'
  }
});

module.exports = mongoose.model('Owner', ownerSchema);
