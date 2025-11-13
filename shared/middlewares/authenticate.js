const { JsonWebTokenError } = require("jsonwebtoken")
const HttpException = require("../error-handling/exceptions/http.exception")
const { verifyToken } = require("../utils/jwt")

const authenticate = (req, res, next) => {
  try {
    const token = req.headers.authorization
    if (!token || !token.startsWith("Bearer ")) {
      throw new HttpException(401, "Authorization token is required")
    }
    const tokenValue = token.split("Bearer ")[1]
    const payload = verifyToken(tokenValue)
    req.user = payload
    next()
  } catch (error) {
    if (error instanceof JsonWebTokenError) {
      throw new HttpException(401, error.message)
    }
    next(error)
  }
}

module.exports = authenticate
