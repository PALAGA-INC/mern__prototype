const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
   product_id : {
      type: String,
      unique: true,
      trim: true,
   },
   title: {
      type: String,
      trim: true,
   },
   price: {
      type: Number,
      trim: true,
   },
   subtitle: {
      type: String,
   },
   description: {
      type: String,
   },
   images: Object,
   variants: [],
   category: {
      type: String,
   },
   checked:{
      type: Boolean,
      default: false
  },
  sold:{
      type: Number,
      default: 0
  },
   
},{
   timestamps: true
})

module.exports = mongoose.model("Product", productSchema)

