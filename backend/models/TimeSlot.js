const mongoose = require('mongoose');
const timeSlotSchema = new mongoose.Schema({
  date: String,
  startTime: String,
  endTime: String,
  isBooked: { type: Boolean, default: false },
  bookedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null }
});
module.exports = mongoose.model('TimeSlot', timeSlotSchema);