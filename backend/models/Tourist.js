
const mongoose = require("mongoose");

const TouristSchema = new mongoose.Schema({
  profileId: {
    type: String,
    unique: true,
    required: true
  },

  name: {
    type: String,
    required: true
  },

  kycNumber: {
    type: String,
    required: true,
    unique: true
  },

  phone: {
    type: String,
    required: true
  },

  emergencyContact: {
    type: String,
    required: true
  },

  password: {
    type: String,
    required: true
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Tourist", TouristSchema);