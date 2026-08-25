
const multer = require("multer")
const { GridFsStorage } = require("multer-gridfs-storage")

const dbConfig= require("./db")

const storage = new GridFsStorage({
   url: dbConfig.url + dbConfig.database,
   options: {useNewUrlParser: true, useUnifiedTopology: true},
   file : (req, file) => {
      console.log(file)
      
      const match = ["image/png", "image/jpeg", "image/jpg", "image/svg+xml" ];
      if(match.indexOf(file.mimetype) === -1) {
         const filename = `${Date.now()}-Honshu-${file.originalname}`;
         return filename;
      }
      return {
         bucketName: dbConfig.imgBucket,
         filename: `${Date.now()}-Honshu-${file.originalname}`
       };
   }
})

const GridFS = multer({storage : storage})
module.exports = GridFS