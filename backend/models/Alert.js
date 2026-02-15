const mongoose = require("mongoose");

const AlertSchema = new mongoose.Schema({

  tripId: String,

  profileId: String,

  latitude: Number,

  longitude: Number,

  status: {
    type: String,
    default: "ACTIVE"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Alert", AlertSchema);
