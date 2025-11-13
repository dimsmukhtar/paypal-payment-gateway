const mongoose = require("mongoose")
const Schema = mongoose.Schema

const cartSchema = new Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  products: [
    {
      productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true,
      },
      title: {
        type: String,
        required: true,
      },
      price: {
        type: Number,
        required: true,
      },
      quantity: {
        type: Number,
        required: true,
      },
      image: {
        type: String,
        required: true,
      },
      totalPrice: {
        type: Number,
        required: true,
      },
    },
  ],
  totalProducts: {
    type: Number,
    default: 0,
  },
  totalCartPrice: {
    type: Number,
    default: 0,
  },
})

const Cart = mongoose.model("Cart", cartSchema)
module.exports = Cart
