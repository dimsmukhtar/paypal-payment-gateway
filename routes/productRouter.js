const router = require("express").Router()
const authenticate = require("../shared/middlewares/authenticate")
const checkSeller = require("../shared/middlewares/checkSeller")
const checkRole = require("../shared/middlewares/checkRole")
const Product = require("../models/Product")
const multer = require("multer")

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "upload/products")
  },
  filename: (req, file, cb) => {
    const timestamp = Date.now()
    const originalName = file.originalname.replace(/\s+/g, "-").replace(/[^a-zA-Z0-9.-]/g, "")
    cb(null, `${timestamp}-${originalName}`)
  },
})

const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/png", "image/jpeg", "image/jpg"]

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error("Invalid file type"), false)
  }
}

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 2 * 1024 * 1024, // 2mb
  },
})

router.post("/", authenticate, checkRole("seller"), upload.array("images", 8), async (req, res) => {
  try {
    const { title, description, category, price, stock } = req.body
    const images = req.files.map((image) => image.fileName)
    if (images.length === 0) {
      return res.status(400).json({ message: "images are required" })
    }
    const newProduct = new Product({
      title,
      description,
      category,
      price,
      stock,
      images,
      seller: req.user._id,
    })

    await newProduct.save()
    res.status(201).json({
      message: "Product created successfully",
      product: newProduct,
    })
  } catch (error) {
    next(error)
  }
})

router.get("/", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1
    const perPage = parseInt(req.query.perPage) || 1
    const queryCategory = req.query.category || null
    let query = {}
    if (queryCategory) {
      query.category = queryCategory
    }
    if (req.query.search) {
      query.title = { $regex: req.query.search, $options: "i" }
    }
    const products = await Product.find({})
      .select("-description -seller -category -__v")
      .skip((page - 1) * perPage)
      .limit(perPage)
      .lean()

    const updatedProducts = products.map((product) => {
      const numberOfReviews = product.reviews.length
      const sumOfRatings = product.reviews.reduce((acc, review) => acc + review.rating, 0)
      const averageRating = sumOfRatings / (numberOfReviews || 1)
      return {
        ...product,
        images: product.images[0],
        review: { numberOfReviews, averageRating },
      }
    })

    const totalProducts = await Product.countDocuments(query)
    const totalPages = Math.ceil(totalProducts / perPage)
    res.json({
      products: updatedProducts,
      totalProducts,
      totalPages,
      currentPage: page,
      postPerPage: perPage,
    })
  } catch (error) {
    next(error)
  }
})

module.exports = router
