const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type:String, unique:true, required:true },
  password: String,
  role: { type:String, enum: ['client','partner','admin'], default: 'client' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
