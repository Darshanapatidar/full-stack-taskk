const express = require("express");
const Subscriber = require("../models/Subscriber");
const router = express.Router();

router.post("/", async (req, res) => {
  const subscriber = new Subscriber({ email: req.body.email });
  await subscriber.save();
  res.json({ message: "Subscribed" });
});

router.get("/", async (req, res) => {
  res.json(await Subscriber.find());
});

module.exports = router;
