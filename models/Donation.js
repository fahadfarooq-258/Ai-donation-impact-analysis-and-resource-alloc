const mongoose = require('mongoose');

const DonationSchema = new mongoose.Schema({
  donor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // ✅ Linked to User model
  amount: { type: Number, required: true },
  program: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Donation', DonationSchema);
