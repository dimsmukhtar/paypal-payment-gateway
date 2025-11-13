const jwt = require("jsonwebtoken")

const generateToken = (_id, name, email, role) => {
  return jwt.sign({ _id, name, email, role }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  })
}

const verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET)
}

module.exports = {
  generateToken,
  verifyToken,
}
