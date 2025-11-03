const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const BookingSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  tour: { type: Schema.Types.ObjectId, ref: 'Tour', required: true },
  seats: { type: Number, default: 1 },
  totalPrice: Number,
  status: { type: String, enum: ['created','confirmed','cancelled'], default: 'created' }
}, { timestamps: true });

module.exports = mongoose.model('Booking', BookingSchema);
