const express = require("express");
const router = express.Router();
const { redeemReward } = require("../controllers/rewardController");
const protect = require("../middleware/auth");

router.post("/redeem/:voucherId", protect, redeemReward);

module.exports = router;
