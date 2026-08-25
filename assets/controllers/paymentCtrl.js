const MidtransClient = require('midtrans-client')
const Payment = require('../model/paymentModel')

const core = new MidtransClient.CoreApi({
   isProduction : false,
   serverKey: "SB-Mid-server-_w377fhNBSXynxAPTT4MecBj",
   clientKey: "SB-Mid-client-IuGVKX9YEp6z_81K"
})


const paymentCtrl = {
   transferBCA:(req, res) => {


      


         let parameter = {
            "payment_type": "bank_transfer",
            "transaction_details": {
               "gross_amount": 24145,
               "order_id": new Date().getTime(),
            },
            "bank_transfer":{
               "bank": "bca"
            }
         }
         core.charge(parameter).then((chargeResponse) => {           
            res.json({msg: chargeResponse})
         }).catch((err) => res.json({msg: err.message}))
   },
   transferBNI:(req, res) => {
         let parameter = {
            "payment_type": "bank_transfer",
            "transaction_details": {
               "gross_amount": 24145,
               "order_id": new Date().getTime(),
            },
            "bank_transfer":{
               "bank": "bni"
            }
         }
         core.charge(parameter).then((chargeResponse) => {           
            res.json({msg: chargeResponse})
         }).catch((err) => res.json({msg: err.message}))
   },

}


module.exports = paymentCtrl