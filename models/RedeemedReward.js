const mongoose = require("mongoose");

const redeemedSchema = mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  voucherId: { type: String, required: true },
  voucherValue: { type: Number, required: true },
  redeemedAt: { type: Date, default: Date.now },
});

redeemedSchema.index({ userId: 1 }); 

module.exports = mongoose.model("RedeemedReward", redeemedSchema);
