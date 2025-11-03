const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Tour = require('../models/Tour');
const auth = require('../middleware/auth');

// create booking (protected)
router.post('/', auth, async (req, res) => {
  const userId = req.user.id;
  const { tourId, seats } = req.body;
  const tour = await Tour.findById(tourId);
  if(!tour) return res.status(404).json({ msg: 'Tour not found' });
  if(seats > tour.seatsAvailable) return res.status(400).json({ msg: 'Not enough seats' });
  tour.seatsAvailable -= seats;
  await tour.save();
  const totalPrice = tour.price * seats;
  const booking = new Booking({ user: userId, tour: tour._id, seats, totalPrice, status: 'confirmed' });
  await booking.save();
  res.json(booking);
});

// get user bookings (protected)
router.get('/me', auth, async (req, res) => {
  const userId = req.user.id;
  const bookings = await Booking.find({ user: userId }).populate('tour');
  res.json(bookings);
});

module.exports = router;
