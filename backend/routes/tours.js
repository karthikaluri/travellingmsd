const express = require('express');
const router = express.Router();
const Tour = require('../models/Tour');
const auth = require('../middleware/auth');

// list tours
router.get('/', async (req, res) => {
  const tours = await Tour.find().limit(100);
  res.json(tours);
});

// create (protected)
router.post('/', auth, async (req, res) => {
  const { title, description, price, durationDays, seatsAvailable } = req.body;
  const tour = new Tour({ title, description, price, durationDays, seatsAvailable });
  await tour.save();
  res.json(tour);
});

module.exports = router;
