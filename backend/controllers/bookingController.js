const dayjs = require('dayjs');
const Booking=require('../models/Booking')
const createBooking = async (req, res) => {
  console.log("Incoming booking request:", req.body);
  console.log("Decoded user:", req.user);

  const { turfName, sportName, day, date, startTime, duration,ownerId } = req.body;
  const userId = req.user.id;

  if (!userId) return res.status(401).json({ msg: 'User ID missing from token' });
  if (!ownerId) return res.status(400).json({ msg: 'Missing ownerId in request' });

  try {
    const start = dayjs(`${date} ${startTime}`, 'YYYY-MM-DD h:mm A');
    let end;

    // Handle duration formats like "1hr", "1.5hr", "30min"
    if (duration.includes('hr')) {
      const hours = parseFloat(duration); // Correctly handles "1.5hr"
      end = start.add(hours, 'hour');
    } else if (duration.includes('min')) {
      const minutes = parseInt(duration); // Correctly handles "30min"
      end = start.add(minutes, 'minute');
    } else {
      return res.status(400).json({ msg: 'Invalid duration format' });
    }

    const newBooking = new Booking({
      user: userId,
      turfName,
      sportName,
      day,
      date,
      startTime,
      endTime: end.format('h:mm A'),
      duration,
      ownerId,
      status:'Booked'
    });
    await newBooking.save();

    res.status(201).json({ msg: 'Booking successful', booking: newBooking });
  } catch (error) {
    console.error('Booking save error:', error);
    res.status(500).json({ msg: 'Server error' });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const userId = req.user?.id;
    console.log("Decoded user ID:", userId);

    if (!userId) {
      return res.status(401).json({ msg: 'Unauthorized: User ID missing' });
    }

    const bookings = await Booking.find({ user: userId }).sort({ date: -1 });
    console.log("Fetched bookings:", bookings);
    
    res.status(200).json(bookings);
  } catch (error) {
    console.error(" Error fetching user's bookings:", error);
    res.status(500).json({ msg: 'Server error', error: error.message });
  }
};

module.exports={createBooking, getMyBookings}

