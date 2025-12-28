const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Voucher = require("./models/Voucher");

dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log("Seeding Vouchers...");

  const vouchers = [
    { voucherId: "AMZ200", brand: "Amazon", value: 200 },
    { voucherId: "ZOM100", brand: "Zomato", value: 100 },
    { voucherId: "FLIP300", brand: "Flipkart", value: 300 },
    { voucherId: "MYN250", brand: "Myntra", value: 250 },
    { voucherId: "SWIG150", brand: "Swiggy", value: 150 },
  ];

  await Voucher.deleteMany({});
  await Voucher.insertMany(vouchers);

  console.log("Vouchers Seeded!");
  process.exit();
});
