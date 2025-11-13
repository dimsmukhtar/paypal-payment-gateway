const mongoose = require("mongoose")

const connectDB = async (mongoUrl) => {
  try {
    console.log(mongoUrl)
    await mongoose.connect(mongoUrl)
    console.log("connected to mongodb")
  } catch (error) {
    console.log("error while connecting to mongodb")
    console.log(error)
  }
}

module.exports = connectDB
