const router = require('express').Router()
const auth = require('../middlewares/auth')
const authAdmin = require('../middlewares/authAdmin')


const { 
      postCategories, 
      getCategories, 
      putCategories, 
      deleteCategories 
      } = require('../controllers/categoryCtrl')

router.route('/category')
      .post(auth, authAdmin, postCategories)
      .get(getCategories)

router.route('/category/:id')
      .put(auth, authAdmin, putCategories)
      .delete(auth, authAdmin, deleteCategories)

module.exports = router