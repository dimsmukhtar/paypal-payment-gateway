const mongoose = require("mongoose")
const Schema = mongoose.Schema

const productSchema = new Schema({
  title: {
    type: String,
    required: [true, "title is required"],
    maxLength: 1000,
  },
  description: {
    type: String,
    required: [true, "description is required"],
    minLength: 50,
  },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  stock: {
    type: Number,
    required: true,
    min: 0,
  },
  images: {
    type: [String],
    required: true,
  },
  reviews: [
    {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
      rating: {
        type: Number,
        required: true,
        min: 0,
        max: 5,
      },
      comment: { type: String },
    },
  ],
})

const Product = mongoose.model("Product", productSchema)
module.exports = Product
