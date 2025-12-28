const Voucher = require("../models/Voucher");
const Wallet = require("../models/Wallet");
const RedeemedReward = require("../models/RedeemedReward");
const Transaction = require("../models/Transaction");
const mongoose = require("mongoose");

exports.redeemReward = async (req, res, next) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { voucherId } = req.params;
    const voucher = await Voucher.findOne({ voucherId });

    if (!voucher.isActive) {
      throw new Error("Voucher is inactive");
    }

    if (!voucher) {
      res.status(404);
      throw new Error("Voucher not found");
    }

    const wallet = await Wallet.findOne({ userId: req.user.id }).session(
      session
    );

    if (wallet.balance < voucher.value) {
      res.status(400);
      throw new Error("Insufficient Balance");
    }

    wallet.balance -= voucher.value;
    await wallet.save({ session });

    await Transaction.create(
      [
        {
          userId: req.user.id,
          type: "DEBIT",
          amount: voucher.value,
          description: `Redeemed ${voucher.brand} Voucher`,
        },
      ],
      { session }
    );

    await RedeemedReward.create(
      [
        {
          userId: req.user.id,
          voucherId: voucher.voucherId,
          voucherValue: voucher.value,
          redeemedAt: new Date(),
        },
      ],
      { session }
    );

    await session.commitTransaction();
    res.json({
      success: true,
      message: "Voucher redeemed successfully",
      newBalance: wallet.balance,
    });
  } catch (error) {
    await session.abortTransaction();
    next(error);
  } finally {
    session.endSession();
  }
};
