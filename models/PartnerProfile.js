const mongoose = require('mongoose');

const PartnerProfileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  services: [String],
  aadhar: String,
  portfolio: [{
    url: String,
    description: String,
    index: Number
  }],
  status: { type: String, enum: ['pending','verified','rejected'], default: 'pending' },
  adminComment: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('PartnerProfile', PartnerProfileSchema);
