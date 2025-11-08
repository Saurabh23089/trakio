const passport = require('passport');
const dotenv = require('dotenv');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const authService = require('../services/authenticationService');
const User = require('../models/user');
const jwt = require('jsonwebtoken')

dotenv.config();

passport.serializeUser((user, done) => {
  console.log("user searialized", user);

  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

// Setup Google OAuth Strategy
passport.use('google', new GoogleStrategy(
  {
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLABCK_URL,
    passReqToCallback: true
  },
  async (req, accessToken, refreshToken, profile, done) => {
    try {
      console.log("accessToken", accessToken);
      console.log("refresh token", refreshToken);

      const user = await authService.authenticateGoogleUser(profile);

      const payload = {};

      console.log("profile",profile);
      

      payload.user = {
        id: user._id,
        email: profile.emails[0].value,
        name: profile.displayName ?? ''
      }

      const userAccessToken = jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, {
        expiresIn: 1 * 60 * 60
      })


      return done(null, {user,accessToken: userAccessToken});
    } catch (error) {
      return done(error, null);
    }
  }
));
