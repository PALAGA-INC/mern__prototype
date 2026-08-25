const router = require("express").Router()
const GridFS = require("../middlewares/GridFS")
const {uploadFile} = require("../controllers/GridFSCtrl")


router.post("/upload" , GridFS.single("file"), uploadFile )

module.exports = router