const mongoose = require("mongoose");

const ClientSchema = new mongoose.Schema({
  imageUrl: String,
  name: String,
  description: String,
  designation: String
});

module.exports = mongoose.model("Client", ClientSchema);
