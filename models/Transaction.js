const mongoose = require("mongoose");

const transactionSchema = mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  type: { type: String, enum: ["CREDIT", "DEBIT"], required: true },
  amount: { type: Number, required: true },
  timestamp: { type: Date, default: Date.now },
});

transactionSchema.index({ userId: 1 }); 

module.exports = mongoose.model("Transaction", transactionSchema);
