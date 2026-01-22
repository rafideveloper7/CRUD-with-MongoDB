const mongoose = require("mongoose");

const connectDatabase = async () => {
  try {
    const conn = await mongoose.connect(
      "mongodb://localhost:27017/myFirstDatabase",
    );
    console.log("db conected successfully localhost:27017");
  } catch (error) {
    console.log(error);
  }
};

module.exports = { connectDatabase };
