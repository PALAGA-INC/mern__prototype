const mongoose = require("mongoose")

const paymentSchema = new mongoose.Schema({
   payment_id : {
      type: String,
      unique: true,
      trim: true,
      required: true
   },
   grossAmmount : {
      type: String,
   },
})

module.export = mongoose.model("Payment", paymentSchema)