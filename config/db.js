const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/BookStore");
    console.log("Database Connected Successfully");
  } catch (error) {
    console.log("Database Connection Failed", error);
  }
};

module.exports = connectDB;
