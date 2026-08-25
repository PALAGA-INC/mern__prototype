const Products = require("../model/productModel");
const Images = require("../model/imageModel");
const {v4} = require("uuid")

class APIFeature {
  constructor(query, queryString) {
    this.query = query;
    this.queryString = queryString;
  }
  filtering() {
    const queryObj = { ...this.queryString };
    const excludedField = ["page", "sort", "limit"];
    excludedField.forEach((el) => delete queryObj[el]);

    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(
      /\b(gte|gt|lt|lte|regex)\b/g,
      (match) => "$" + match
    );

    this.query.find(JSON.parse(queryStr));

    return this;
  }
  sorting() {
    if (this.queryString.sort) {
      const sortBy = this.queryString.sort.split(",").join(" ");
      this.query = this.query.sort(sortBy);
    } else {
      this.query = this.query.sort("-cretedAt");
    }
    return this;
  }
  piginating() {
    const page = this.queryString.page * 1 || 1;
    const limit = this.queryString.limit * 1 || 3;
    const skip = (page - 1) * limit;
    this.query = this.query.skip(skip).limit(limit);
    return this;
  }
}

const productCtrl = {
  getProduct: async (req, res) => {
    try {
      const features = new APIFeature(Products.find(), req.query)
        .filtering()
        .sorting();
      const products = await features.query;

      return res.status(200).json({
        status: "success",
        result: products.length,
        products: products,
      });
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
  postProduct: async (req, res) => {
    try {
      const image = await Images.find({});
      const images = { ...image };
      if(!image) return res.status(400).json({msg : "No images Uploaded"})
      
      const { title, price, description, subtitle, category } = req.body;
      const newProduct = new Products({
        product_id : v4(),
        title,
        price,
        description,
        subtitle,
        category,
        // variants, 
        images,
      });

      newProduct.save() 

      return res.status(200).json({ msg: "success created a product" })
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  }, 
  putProduct: async (req, res) => {
    try {
      const { title, price, description, images, size, color, category } =
        req.body;
      if (!images) return res.status(400).json({ msg: "No image uploaded" });

      await Products.findOneAndUpdate(
        { _id: req.params.id },
        {
          title,
          price,
          description,
          images,
          size,
          color,
          category,
        }
      );

      return res.status(200).json({ msg: "success updated a product" });
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
  deleteProduct: async (req, res) => {
    try {
      await Products.findByIdAndDelete(req.params.id);

      return res.status(200).json({ msg: "success deleted a product" });
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
};

module.exports = productCtrl;
