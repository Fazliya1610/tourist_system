const express = require("express");
const router = express.Router();

const Alert = require("../models/Alert");


/*
CREATE SOS
*/

router.post("/create", async (req, res) => {

  const alert = new Alert(req.body);

  await alert.save();

  res.json({ message: "SOS created" });

});


/*
GET ALL ALERTS
*/

router.get("/all", async (req, res) => {

  const alerts = await Alert.find();

  res.json(alerts);

});


module.exports = router;
