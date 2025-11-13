const Joi = require("joi")

const createUserSchema = Joi.object({
  name: Joi.string().required().min(3),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  deliveryAddress: Joi.string().required().min(5),
})

module.exports = { createUserSchema }
