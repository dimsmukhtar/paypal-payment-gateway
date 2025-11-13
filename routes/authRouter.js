const passport = require("passport")
const { generateToken } = require("../shared/utils/jwt")

const router = require("express").Router()

router.get("/google", passport.authenticate("google", { scope: ["email", "profile"] }))
router.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: "http://localhost:5173/login",
  }),
  (req, res) => {
    const user = req.user
    const accessToken = generateToken({ _id: user._id, name: user.name, email: user.email })

    res.status(200).json({ message: "User logged in successfully", accessToken })

    // const user = req.user as any
    // const accessToken = signJwt({ id: user.id, email: user.email })
    // const refreshToken = signJwt({ id: user.id, email: user.email }, "refresh")

    // setAuthCookies(res, accessToken, refreshToken)
    // res.redirect(process.env.FRONTEND_URL + "/dashboard")
  }
)

router.get("/facebook", passport.authenticate("facebook", { scope: ["public_profile", "email"] }))
router.get(
  "/facebook/callback",
  passport.authenticate("facebook", {
    session: false,
    failureRedirect: "http://localhost:5173/login",
  }),
  (req, res) => {
    const user = req.user
    const accessToken = generateToken({ _id: user._id, name: user.name, email: user.email })

    res.status(200).json({ message: "User logged in successfully", accessToken })
    // console.log(user)
    // res.redirect("http://localhost:5173")
  }
)

module.exports = router
