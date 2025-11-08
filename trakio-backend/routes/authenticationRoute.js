const express = require('express');
const authRouter = express.Router();
const passport = require('passport');
const {generateRefreshToken} = require('../services/authenticationService');
const {validateAuthToken } = require('../middlewares/auth.js')


authRouter.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));

authRouter.get(
    "/google/redirect",
    passport.authenticate("google", { session: false, failureRedirect: "/login" }),
    (req, res) => {
        console.log("redirect");
        console.log("successfully authenticated user");

        console.log("req",req);
        
        console.log("user in route", req.user);
        res.cookie("accessToken", req.user.accessToken, { httpOnly: true });
        res.redirect(process.env.SUCCESS_REDIRECT_URL);
    }
);

authRouter.post('/refresh',generateRefreshToken);

authRouter.post('/profile',validateAuthToken,generateRefreshToken);



// authRouter.get('/google/redirect',
//   passport.authenticate('google', { failureRedirect: '/login', failureMessage: true }),
//   function(req, res) {
//     res.redirect('http://localhost:5173/home');
//   });




module.exports = { authRouter };
