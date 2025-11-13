const router = require("express").Router()
const multer = require("multer")
const Category = require("../models/Category")

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "upload/category")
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

router.post("/", upload.single("icon"), async (req, res) => {
  try {
    if (!req.body.name || !req.file) {
      return res.status(400).res.json({
        message: "name and icon are required",
      })
    }

    const category = new Category({
      name: req.body.name,
      image: req.file.filename,
    })

    await category.save()
    res.status(201).json({
      message: "Category created successfully",
    })
  } catch (error) {
    next(error)
  }
})

module.exports = router
