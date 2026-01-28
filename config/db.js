const mongoose = require("mongoose");
const colors = require("colors");
//fun mongoose database connection
const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log(`connected to Database${mongoose.connection.host}`.bgWhite);
  } catch (error) {
    console.log("DB error", error, colors.bgYellow);
  }
};

module.exports = connectDb;
