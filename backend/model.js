const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: String,
  age: Number,
  gender: String,
  email: String,
  phone: String,
  bloodGroup: String,
  address: String,
  willingToDonate: String,
  password: String
});

const User = mongoose.model('User', userSchema);

module.exports = User;
