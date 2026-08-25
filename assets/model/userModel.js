const mongoose = require('mongoose')
let user;

const userSchema = new mongoose.Schema({
   name: {
      type: String,
      required: [true],
      trim: true
  },
  email: {
      type: String,
      required: [true],
      unique: true
  },
  password: {
      type: String,
      required: [true]
  },
  role: {
      type: Number,
      default: 0
  },
  avatar : {
        type: Object,
        default: user
    },
  cart: {
      type: Array,
      default: []
  }
}, {
  timestamps: true
})

module.exports = mongoose.model('Users', userSchema)


