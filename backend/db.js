const dns = require('dns');
// Temporary workaround for local DNS issue
dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require("mongoose");
require("dotenv").config();

const mongoDB = async () => {
  try {
    

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");
  } catch (error) {
    console.error(error);
  }
};

module.exports = mongoDB;