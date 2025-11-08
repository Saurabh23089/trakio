const authDao = require('../dao/authenticationDao');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const { getUserById } = require('../dao/authenticationDao');
const myconstant = require('../constants/constants');
const {config} = require('../paraenv');

dotenv.config();

const authenticateGoogleUser = async (profile, userAccessTtoken) => {

  const existingUser = await authDao.findUserByGoogleId(profile.id);
  if (existingUser) return existingUser;

  const newUser = {
    googleId: profile.id,
    name: profile.displayName,
    email: profile.emails?.[0]?.value || '',
    photo: profile.photos?.[0]?.value || '',
    // access_token: userAccessTtoken
  };

  const user = await authDao.createUser(newUser);
  return user;

};

const generateRefreshToken = async (req, res) => {
  try {

    console.log("refresh token");

    const { accessToken } = req.body;
    if (!accessToken) {
      return res.status(myconstant.AUTH_CODE).json({ message: myconstant.MISSINGREFRESHTOKEN });
    }

    const decoded = jwt.verify(accessToken, process.env.TOKEN_SECRET);
    console.log("decoded", decoded);

    const payload = {};
    payload.user = {
      ...decoded.user
    }

    const newAccessToken = jwt.sign(payload, config.ACCESS_TOKEN_SECRET, {
      expiresIn: '1hr'
    })

    const newRefreshToken = jwt.sign(payload, config.REFRESH_TOKEN_SECRET, {
      expiresIn: '1hr'
    });

    res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: true,
      maxSite: "strict",
      maxAge: 30 * 24 * 60 * 60,
      path: '/'
    })

    return res.status(myconstant.DATA_CREATE_CODE).json({
      success: true,
      message: myconstant.REFRESHTOKENGENERATED,
      data: {
        accessToken: newAccessToken
      }
    })


  }
  catch (error) {
    console.log("error in refresh token", error);
    res.status(myconstant.COMMON_ERROR).json({
      success: false,
      message: myconstant.INTERNAL_SERVER_ERROR
    })

  }
}

const getUserProfile = async (req, res) => {
  try {
    const user_id = req.userid;
    const user = await getUserById(user_id);

    console.log('fetched user', user);


    if (!user) {
      return res.status(myconstant.BAD_REQUEST).json({
        success: false,
        message: myconstant.NOUSERFOUND
      })
    }

    return res.status(myconstant.GOOD_CODE).json({
      success: true,
      message: myconstant.USERPROFILEFETCHED,
      data: user
    })


  }
  catch (error) {
    console.log("error while fetching the profile", error);
    return res.status(myconstant.COMMON_ERROR).json({
      success: false,
      message: myconstant.INTERNAL_SERVER_ERROR
    })
  }
}



module.exports = {
  authenticateGoogleUser,
  generateRefreshToken,
  getUserProfile
};
