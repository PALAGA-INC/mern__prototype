const Images = require("../model/imageModel");
const Users = require("../model/userModel");
const Products = require("../model/productModel");

const imageCtrl = {
  avatarImageUpload: async (req, res) => {
    try {
      const files = req.files.file;

      const isfile =
        files.mimetype === "image/png" ||
        files.mimetype === "image/jpg" ||
        files.mimetype === "image/jpeg" ||
        files.mimetype === "image/svg+xml";
      if (!isfile) return res.status(400).json({ msg: "wrong file format" });
      if (files.size >= 1000000)
        return res.status(400).json({ msg: "file size is to big" });

      let filesArray = [];
      const buffer = files.data;
      const state = {
        name: files.name,
        tag: `data:${files.mimetype};base64,${buffer.toString("base64")}`,
      };
      filesArray.push(state);
      const newFiles = new Images({
        assets: filesArray,
      });

      await newFiles.save();
      const gg = newFiles.assets[0].tag;

      await Users.findOneAndUpdate(
        { _id: req.user.id },
        {
          avatar: gg,
        }
      );

      await Images.collection.drop();

      return res.status(200).json({ msg: "success uploaded", gg });
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
  productImageUpload: async (req, res) => {
    try {
      const files = req.files.file;
      let filesArray = [];
      if (files.length > 1) {
        files.map((file) => {
          const isfile =
            file.mimetype === "image/png" ||
            file.mimetype === "image/jpg" ||
            file.mimetype === "image/jpeg" ||
            file.mimetype === "image/svg+xml";
          if (!isfile)
            return res.status(400).json({ msg: "wrong file format" });
          if (file.size >= 1000000)
            return res.status(400).json({ msg: "file size is to big" });

          const buffer = file.data;
          const state = {
            name: file.name,
            tag: `data:${file.mimetype};base64,${buffer.toString("base64")}`,
          };
          filesArray.push(state);
        });
      }
      return res.status(200).json({ msg: "request send !", filesArray });
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
  ImagesUpload: async (req, res) => {
    try {
      const files = req.files.file;
      let src = [];
      if (files.length > 1) {
        files.map((file) => {
          const buffer = file.data;
          const tag = `data:${file.mimetype};base64,${buffer.toString(
            "base64"
          )}`;
          src.push(tag);
        });
      }else{
        const buffer = files.data;
        const tag = `data:${files.mimetype};base64,${buffer.toString(
          "base64"
        )}`;
        src.push(tag);
      }
      const newFiles = new Images({ src });
      newFiles.save()
      const exists = Images.find({})
      if(exists) {
        await Images.collection.deleteMany();
      }else{
        null
      }
      return res.status(200).json({ src });
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
};

module.exports = imageCtrl;
