const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  vehicleNumber: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ["car", "bike", "truck"]
  }
}, { timestamps: true });

module.exports = mongoose.model("Vehicle", vehicleSchema);