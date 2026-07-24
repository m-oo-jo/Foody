const dns = require("dns");
// Temporary workaround for local DNS issue
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");
require("dotenv").config();

const mongoDB = async () => {
  try {
    //connection to db
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    //fetching data from db
    const fetched_data = await mongoose.connection.db
      .collection("food-items")
      .find({})
      .toArray();
    const foodCategory = await mongoose.connection.db
      .collection("food_category")
      .find({})
      .toArray();

    global.food_items = fetched_data;
    global.food_category = foodCategory;
  } catch (error) {
    console.error(error);
  }
};

module.exports = mongoDB;
