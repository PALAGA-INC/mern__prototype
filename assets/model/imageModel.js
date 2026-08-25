const mongoose = require("mongoose")

const ImageSchema = new mongoose.Schema({
   src : Object
})

module.exports = new mongoose.model("image", ImageSchema)