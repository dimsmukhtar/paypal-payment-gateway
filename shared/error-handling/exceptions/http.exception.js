class HttpException extends Error {
  constructor(statusCode, message) {
    super(message)
    this.statusCode = statusCode
    Object.setPrototypeOf(this, new.target.prototype)
    Error.captureStackTrace(this, this.constructor)
  }

  serialize() {
    return {
      success: false,
      statusCode: this.statusCode,
      message: this.message,
      timestamp: new Date().toISOString(),
    }
  }
}

module.exports = HttpException
