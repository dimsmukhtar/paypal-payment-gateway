const HttpException = require("./exceptions/http.exception")

const errorMiddleware = (err, req, res, next) => {
  if (err instanceof HttpException) {
    const statusCode = err.statusCode || 500
    return res.status(statusCode).json(err.serialize())
  }

  console.log(err)
  res.status(500).json({
    success: false,
    statusCode: 500,
    message: "UNKNOWN_ERROR",
  })
}

module.exports = errorMiddleware
