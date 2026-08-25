const router = require('express').Router();


const {transferBCA , transferBNI} = require('../controllers/paymentCtrl')

router.post('/bank_transfer/bca', transferBCA)
router.post('/bank_transfer/bni', transferBNI)

module.exports = router ;