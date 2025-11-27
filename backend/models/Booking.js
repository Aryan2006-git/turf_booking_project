const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Owner', required: true }, // <-- ADD THIS
  turfName: { type: String, required: true },
  sportName: { type: String, required: true },
  day: { type: String, required: true },
  date: { type: String, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  duration: { type: String, required: true },
  status: { type: String, default: 'Not Booked' }
});

module.exports = mongoose.model('Booking', bookingSchema);
