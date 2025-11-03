const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const TourSchema = new Schema({
  title: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  durationDays: Number,
  seatsAvailable: { type: Number, default: 999 }
}, { timestamps: true });

module.exports = mongoose.model('Tour', TourSchema);
