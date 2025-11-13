const router = require("express").Router()

const Cart = require("../models/Cart")
const Product = require("../models/Product")
const authenticate = require("../shared/middlewares/authenticate")

// add product to cart
router.post("/:productId", authenticate, async (req, res) => {
  try {
    const product = await Product.findById(req.params.productId)
    if (!product) {
      return res.status(404).json({ message: "Product not found" })
    }
    let cart = await Cart.findOne({ user: req.user._id })
    if (!cart) {
      cart = await Cart.create({
        user: req.user._id,
        products: [],
        totalProducts: 0,
        totalCartPrice: 0,
      })
    }
    const productExistsIndex = cart.products.findIndex(
      (product) => product.productId === req.params.productId
    )
    if (productExistsIndex !== -1) {
      cart.products[productExistsIndex].quantity += req.body.quantity
    } else {
      cart.products.push([
        {
          productId: product._id,
          title: product.title,
          price: product.price,
          quantity: req.body.quantity,
          image: product.images[0],
        },
      ])
    }
    cart.totalProducts = cart.products.reduce((total, product) => {
      return total + product.quantity
    }, 0)
    cart.totalCartPrice = cart.products.reduce((total, product) => {
      return total + product.price * product.quantity
    }, 0)
    await cart.save()
    res.status(200).json(cart)
  } catch (error) {
    next(error)
  }
})

module.exports = router
