
const User = require('../models/user');

const findUserByGoogleId = async (googleId) => {
  try {
    return await User.findOne({ googleId });
  }
  catch (error) {
    throw new Error(error);
  }

};

const findUserByEmail = async (email) => {
  try {
    return await User.findOne({ email });
  }
  catch (error) {
    throw new Error(error)
  }

};

const createUser = async (userData) => {
  try {
    const user = new User(userData);
    return await user.save();
  }
  catch (error) {
    throw new Error(error);
  }

};

const updateUserTokens = async (userId, accessToken, refreshToken) => {
  try {
    return await User.findByIdAndUpdate(
      userId,
      { access_token: accessToken, refresh_token: refreshToken },
      { new: true }
    );
  }
  catch (error) {
    throw new Error(error);
  }

};

const getUserById = async (userId) => {
  try {
    const user = await User.findOne({ _id: userId });
    return user;
  }
  catch (error) {
    console.log("error while fetching user profile", error);
    throw new Error(error)
  }
}

module.exports = {
  findUserByGoogleId,
  findUserByEmail,
  createUser,
  updateUserTokens,
  getUserById
};
