const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  sport: { type: String, required: true },
  turfId: { type: mongoose.Schema.Types.ObjectId, ref: 'Owner', required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  isPrivate: { type: Boolean, default: false },
  joinCode: { type: String }, // for private games
  players: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], // joined users
  maxPlayers: { type: Number, default: 10 },
});

module.exports = mongoose.model('Game', gameSchema);
