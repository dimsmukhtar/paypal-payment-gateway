const router = require("express").Router()

const User = require("../models/User")
const { hashPassword, comparePassword } = require("../helpers/hash")
const validate = require("../validations/validation")
const { createUserSchema } = require("../validations/user.validation")
const { generateToken } = require("../shared/utils/jwt")
const authenticate = require("../shared/middlewares/authenticate")

router.post("/register", async (req, res, next) => {
  try {
    const user = validate(createUserSchema, req.body)
    const findUser = await User.findOne({ email: user.email })
    if (findUser) {
      return res.status(400).json({ message: "User already exists" })
    }

    const newUser = new User({
      ...user,
      provider: "local",
      password: await hashPassword(user.password),
    })
    await newUser.save()
    const token = generateToken(newUser._id, newUser.name, newUser.email, newUser.role)
    res.status(201).json({ message: "User registered successfully", token })
  } catch (error) {
    next(error)
  }
})

router.post("/login", async (req, res, nest) => {
  try {
    if (!req.body.email || !req.body.password) {
      return res.status(400).json({ message: "Email and Password are required" })
    }
    const user = await User.findOne({ email: req.body.email })
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }
    const isPasswordMatch = await comparePassword(req.body.password, user.password)
    if (!isPasswordMatch) {
      return res.status(400).json({ message: "Invalid password" })
    }
    const token = generateToken(user._id, user.name, user.email, user.role)
    res.status(200).json({ message: "User logged in successfully", token })
  } catch (error) {
    next(error)
  }
})

router.get("/", authenticate, (req, res, next) => {
  try {
    res.status(200).json({ message: "User is authenticated" })
  } catch (error) {
    next(error)
  }
})

module.exports = router
