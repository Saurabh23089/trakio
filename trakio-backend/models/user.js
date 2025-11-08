const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  googleId: {
    type: String,
    required: true,
    unique: true,
  },

  name: {
    type: String,
    required: true,
    trim: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },

  photo: {
    type: String,
    default: '',
  },

  phone: {
    type: String,
    default: '',
  },

  is_active: {
    type: Boolean,
    default: true,
  },

  // access_token: {
  //   type: String,
  //   // defaultvalue : NULL
  // },

  refresh_token: {
    type: String,
    // default:NULL
  },

}, {
  timestamps: {
    createdAt: 'created_at',
    modified_at: 'updated_at'
  }
});

module.exports = mongoose.model('User', userSchema);
