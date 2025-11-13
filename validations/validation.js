const HttpException = require("../shared/error-handling/exceptions/http.exception")

const validate = (schema, requestBody) => {
  const result = schema.validate(requestBody, {
    abortEarly: false,
    allowUnknown: false,
  })

  if (result.error) {
    throw new HttpException(400, result.error.message)
  } else {
    return result.value
  }
}

module.exports = validate
