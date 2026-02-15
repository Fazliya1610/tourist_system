

const mongoose = require("mongoose");

const TripSchema = new mongoose.Schema({
  tripId: {
    type: String,
    required: true,
    unique: true
  },

  profileId: {
    type: String,
    required: true
  },

  source: {
    type: String,
    required: true
  },

  destination: {
    type: String,
    required: true
  },

  startDateTime: {
    type: String,
    required: true
  },

  endDateTime: {
    type: String,
    required: true
  },

  tripHash: {
    type: String,
    required: true
  },

  status: {
    type: String,
    default: "ACTIVE"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Trip", TripSchema);