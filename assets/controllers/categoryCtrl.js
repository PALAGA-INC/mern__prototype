const Category = require('../model/categoryModel')


const categoryCtrl = {
   postCategories : async (req, res) => {
      try {

         const {name} = req.body
         const category = await Category.findOne({name})
         if(category) return res.status(400).json({msg: "This category already exists"})

         const newCategory = new Category({name})

         await newCategory.save()

         return res.status(200).json({msg : "success creating category"})
      } catch (err) {
         return res.status(500).json({msg: err.message})
      }
   },
   getCategories : async (req, res) => {
      try {
         const categories = await Category.find()

         return res.status(200).json({categories})
      } catch (err) {
         return res.status(500).json({msg: err.message})
      }
   },
   putCategories : async (req, res) => {
      try {
         const { name } = req.body;
         await Category.findOneAndUpdate({_id: req.params.id},{
            name : name
         })

         return res.status(200).json({msg : "success update category!"})
      } catch (err) {
         return res.status(500).json({msg: err.message})
      }
   },
   deleteCategories : async (req, res) => {
      try {  
         await Category.findByIdAndDelete(req.params.id)

         return res.status(200).json({msg : "category success deleted!"})
      } catch (err) {
         return res.status(500).json({msg: err.message})
      }
   }
}

module.exports = categoryCtrl