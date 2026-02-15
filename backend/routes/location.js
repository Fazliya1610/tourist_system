const express = require("express");
const router = express.Router();

const Location = require("../models/Location");


/*
SAVE LOCATION
*/
router.post("/update", async (req, res) => {

  try {

    const location = new Location(req.body);

    await location.save();

    res.json({ message: "Location saved" });

  } catch (err) {

    res.status(500).json({ message: "Error saving location" });

  }

});


/*
GET LOCATION BY TRIP
*/

router.get("/:tripId", async (req, res) => {

  const location = await Location
  .find({ tripId: req.params.tripId })
  .sort({ timestamp: -1 })
  .limit(1);

  res.json(location);

});


module.exports = router;
