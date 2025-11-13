const { authenticate } = require("passport")
const axios = require("axios")
const { paypal, getAccessToken } = require("../config/paypal")
const Cart = require("../models/Cart")
const Order = require("../models/Order")
const router = require("express").Router()

router.post("/paypal/create-order", authenticate, async (req, res) => {
  try {
    const shippingAddress = req.body.shippingAddress
    if (!shippingAddress) {
      return res.status(400).json({
        message: "Shipping Address is required",
      })
    }
    const cart = await Cart.findOne({ user: req.user._id })
    if (!cart || cart.products.length === 0) {
      return res.status(400).json({
        message: "Cart is empty",
      })
    }
    const token = await getAccessToken()
    const response = await axios.post(
      `${paypal.baseUrl}/v2/checkout/orders`,
      {
        intent: "CAPTURE",
        purchase_units: [
          {
            description: "Shopping Cart Order",
            amount: {
              currency_code: "USD",
              value: cart.totalCartPrice,
            },
          },
        ],
        application_context: {
          return_url: process.env.FRONTEND_REDIRECT_SUCCESS_PAYMENT,
          cancel_url: process.env.FRONTEND_REDIRECT_CANCEL_PAYMENT,
        },
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    )

    res.json({
      approvalUrl: response.data.links.find((link) => link.rel === "approve").href,
    })
  } catch (error) {
    next(error)
  }
})

router.post("/paypal/capture-order", authenticate, async (req, res) => {
  try {
    const orderId = req.body.orderId

    if (!orderId) {
      return res.status(400).json({
        message: "Order Id is required",
      })
    }
    const token = await getAccessToken()
    const response = await axios.post(
      `${paypal.baseUrl}/v2/checkout/orders/${orderId}/capture`,
      {},
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    )
    if (response.data.status === "COMPLETED") {
      const cart = await Cart.findOne({ user: req.user._id })
      const newOrder = new Order({
        user: req.user._id,
        products: cart.products,
        totalProducts: cart.totalProducts,
        totalPrice: cart.totalCartPrice,
        shippingAddress: shippingAddress,
        paymentStatus: "paid",
        paymentId: response.data.id,
      })

      await newOrder.save()
      await cart.deleteOne()
      res.json({ status: response.data.status })
    } else {
      return res.status({
        message: "Payment doesn't captured. Payment is not completed",
      })
    }
  } catch (error) {
    next(error)
  }
})

module.exports = router
