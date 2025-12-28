const Wallet = require("../models/Wallet");
const Transaction = require("../models/Transaction");
const mongoose = require("mongoose");

exports.getWallet = async (req, res, next) => {
  try {
    const wallet = await Wallet.findOne({ userId: req.user.id });
    const transactions = await Transaction.find({ userId: req.user.id }).sort({
      timestamp: -1,
    });

    res.json({
      balance: wallet.balance,
      recent_transactions: transactions,
    });
  } catch (error) {
    next(error);
  }
};

exports.addMoney = async (req, res, next) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const { amount } = req.body;
    if (!amount || amount <= 0) throw new Error("Invalid amount");

    const wallet = await Wallet.findOneAndUpdate(
      { userId: req.user.id },
      { $inc: { balance: amount } },
      { new: true, session }
    );

    await Transaction.create(
      [
        {
          userId: req.user.id,
          type: "CREDIT",
          amount: amount,
          description: "Added money to wallet",
        },
      ],
      { session }
    );

    await session.commitTransaction();
    res.json({ success: true, balance: wallet.balance });
  } catch (error) {
    await session.abortTransaction();
    next(error);
  } finally {
    session.endSession();
  }
};
