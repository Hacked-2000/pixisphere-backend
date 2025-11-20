const mongoose = require('mongoose');

const InquirySchema = new mongoose.Schema({
  client: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  category: String,
  date: Date,
  budget: Number,
  city: String,
  referenceImageUrl: String,
  tags: [String],
  status: { type: String, enum: ['new','responded','booked','closed'], default: 'new' },
  assignedTo: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Inquiry', InquirySchema);
