const checkSeller = (req, res, next) => {
  if (!req.user || req.user.role !== "seller") {
    return res.status(401).json({ message: "access deines: seller only" })
  }

  next()
}

module.exports = checkSeller
