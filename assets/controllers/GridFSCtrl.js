const GridFSCtrl = {
   uploadFile : async (req, res) => {
      try {

         const file = req.file
         console.log(file);
         
         
         return res.status(500).json({msg: "upload success"})
      } catch (err) {
         return res.status(500).json({msg: err.message})
      }
   }
}
module.exports = GridFSCtrl