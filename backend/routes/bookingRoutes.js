// const express = require('express');
// const router = express.Router();
// const { createBooking ,getMyBookings} = require('../controllers/bookingController');
// const authMiddleware = require('../middleware/auth');
// const Owner = require('../models/Owner');

// router.get('/all-turfs', async (req, res) => {
//   try {
//     const turfs = await Owner.find(); // This gives you turf + owner info
//     res.json(turfs); // _id will be available as ownerId in frontend
//   } catch (error) {
//     console.error('Error fetching turfs:', error);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// // POST: Create a booking
// router.post('/', authMiddleware, createBooking);

// //GET all bookings made by the logged-in user
// router.get('/my-bookings', authMiddleware, getMyBookings);

// module.exports = router;
const express = require('express');
const router = express.Router();
const { createBooking, getMyBookings } = require('../controllers/bookingController');
const authUser = require('../middleware/authUser');
const Owner = require('../models/Owner');
const Booking = require('../models/Booking');

// GET all turfs (with owner info)
router.get('/all-turfs', async (req, res) => {
  try {
    const turfs = await Owner.find();
    res.json(turfs);
  } catch (error) {
    console.error('Error fetching turfs:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST: Create a booking
router.post('/', authUser, createBooking);

// GET: All bookings made by the logged-in user
router.get('/my-bookings', authUser, getMyBookings);

// ✅ PUT: Cancel a booking
router.put('/cancel/:id', authUser, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Optional: check if the logged-in user is the one who made the booking
    if (booking.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized to cancel this booking' });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({ message: 'Booking cancelled successfully', booking });
  } catch (error) {
    console.error('Cancel Booking Error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get("/booked-slots/:date", async(req,res)=>{
  try{
    const {date}=req.params;

    const bookings=await Booking.find({
      date,
      status:"Booked"
    })
    res.json(bookings);
  }catch(err){
    console.error('Error fetching booked slots:', err)
    res.status(500).json({ message: 'Server error' });
  }
})

module.exports = router;
