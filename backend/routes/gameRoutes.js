const express = require('express');
const router = express.Router();
const Game = require('../models/Game');
const auth = require('../middleware/authUser'); // for logged-in users
const { nanoid } = require('nanoid');

// ✅ Create Game
router.post('/create', auth, async (req, res) => {
  const { sport, turfId, date, time, isPrivate, maxPlayers } = req.body;

  try {
    const joinCode = isPrivate ? nanoid(6).toUpperCase() : null;

    const newGame = new Game({
      createdBy: req.user.id,
      sport,
      turfId,
      date,
      time,
      isPrivate,
      joinCode,
      players: [req.user.id],
      maxPlayers,
    });

    await newGame.save();
    res.json(newGame);
  } catch (err) {
    console.error('Create Game Error:', err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// ✅ Get Public Games
router.get('/public', async (req, res) => {
  try {
    const games = await Game.find({ isPrivate: false }).populate('createdBy', 'name').populate('turfId', 'turfName');
    res.json(games);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// ✅ Join Game by ID or Join Code
router.post('/join', auth, async (req, res) => {
  const { gameId, joinCode } = req.body;

  try {
    let game;

    if (joinCode) {
      game = await Game.findOne({ joinCode });
    } else {
      game = await Game.findById(gameId);
    }

    if (!game) return res.status(404).json({ msg: 'Game not found' });

    if (game.players.includes(req.user.id))
      return res.status(400).json({ msg: 'Already joined' });

    if (game.players.length >= game.maxPlayers)
      return res.status(400).json({ msg: 'Game is full' });

    game.players.push(req.user.id);
    await game.save();

    res.json({ msg: 'Joined successfully', game });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;