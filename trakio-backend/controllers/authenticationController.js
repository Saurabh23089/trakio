const passport = require('passport');
const myconstant = require('../constants/constants')

const googleAuth = passport.authenticate('google', {
  scope: ['profile', 'email'],
});

const googleAuthCallback = passport.authenticate('google', {
  failureRedirect: '/login',
  successRedirect: process.env.SUCCESS_REDIRECT_URL, 
});

const logout = (req, res) => {
  req.logout((err) => {
    if (err) return res.status(myconstant.COMMON_ERROR).send('Logout error');
    res.redirect('/');
  });
};

module.exports = {
  googleAuth,
  googleAuthCallback,
  logout,
};
