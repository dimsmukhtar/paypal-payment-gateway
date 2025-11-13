const mongoose = require("mongoose")
const Schema = mongoose.Schema

const userSchema = new Schema({
  name: {
    type: String,
    required: true,
    minLength: 3,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
  },
  provider: {
    type: String,
    enum: ["local", "google", "facebook"],
  },
  providerId: {
    type: String,
    unique: true,
  },
  deliveryAddress: {
    type: String,
    minLength: 5,
  },
  role: {
    type: String,
    enum: ["user", "seller", "admin"],
    default: "user",
  },
})

const User = mongoose.model("User", userSchema)

module.exports = User
