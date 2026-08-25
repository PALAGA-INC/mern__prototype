'use strict';
const express = require('express')
const router = express.Router()
const {avatarImageUpload, productImageUpload, ImagesUpload} = require('../controllers/imageCtrl')
const auth = require("../middlewares/auth");
const authAdmin = require("../middlewares/authAdmin")

router.post('/avatar_upload',auth , avatarImageUpload)
router.post('/products_upload',auth ,authAdmin, productImageUpload)
router.post('/uploads',auth ,authAdmin,ImagesUpload)

module.exports = router