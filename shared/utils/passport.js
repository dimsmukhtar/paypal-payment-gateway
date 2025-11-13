const passport = require("passport")
const GoogleStrategy = require("passport-google-oauth2").Strategy
const FacebookStrategy = require("passport-facebook").Strategy

const User = require("../../models/User")

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "http://localhost:3000/api/auth/google/callback",
      passReqToCallback: true,
    },
    async function (request, accessToken, refreshToken, profile, done) {
      try {
        const providerId = profile.id
        const email = profile.emails[0].value
        const name = profile.displayName

        let user = await User.findOne({ providerId })
        if (!user) {
          user = new User({
            providerId,
            provider: "google",
            email,
            name,
          })
          await user.save()
        }

        return done(null, user)
      } catch (error) {
        return done(error, null)
      }
    }
  )
)

passport.use(
  new FacebookStrategy(
    {
      clientID: process.env.FACEBOOK_CLIENT_ID,
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
      callbackURL: "http://localhost:3000/api/auth/facebook/callback",
      profileFields: ["id", "displayName", "name", "emails", "photos"],
    },
    async (request, accessToken, refreshToken, profile, done) => {
      try {
        console.log("profile facebook")
        console.log(profile)
        const providerId = profile.id
        const email = profile.emails[0].value
        const name = profile.displayName

        let user = await User.findOne({ providerId })
        if (!user) {
          user = new User({
            providerId,
            provider: "facebook",
            email,
            name,
          })
          await user.save()
        }

        return done(null, user)
      } catch (err) {}
    }
  )
)
