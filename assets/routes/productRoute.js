const router = require('express').Router()
const auth = require('../middlewares/auth')
const authAdmin = require('../middlewares/authAdmin')

const {getProduct, postProduct, putProduct, deleteProduct} = require('../controllers/productCtrl')

router.route('/products')
            .get(getProduct)
            .post(auth, authAdmin, postProduct)

router.route('/products/:id')
            .put(auth, authAdmin, putProduct)
            .delete(auth, authAdmin, deleteProduct)

module.exports = router