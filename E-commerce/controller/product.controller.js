const Product = require("../model/product.model")
const fs = require("fs");
const path = require("path");

exports.Addproduct = async(req,res) => {
    try{
        let product = await Product.findOne({title: req.body.title,isdelete:false})
        if(product){
            return res.json({message:"Product Already exist"})
        }

        let Imagepath = []
        if(req.files){
            Imagepath = req.files.map(file => `/uplaod/${file.filenam}`)
        }

        product = await Product.create({
            ...req.body,
            ProductImages:Imagepath
        })
        return res.json({message:"Product Added",product})
    }catch(error){
        console.log(error)
        return res.json({message: "server error !"})
    }
}

exports.GetAllproduct = async (req, res) => {
  try {
    const { search, sortby, sortorder } = req.query;

    let filter = { isdelete: false };

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } }
      ];
    }
    let sort = {};
    if (sortby) {
      sort[sortby] = sortorder === "asc" ? 1 : -1;
    }

    let product = await Product.find(filter)
    .populate({ path: "category", select: "CategoryName" })
    .populate({ path: "subCategory", select: "Subcategoryname" })
    .sort(sort)
    return res.json({
      message: "Fetched All product",
      product
    });

  } catch (error) {
    console.log(error);
    return res.json({ message: "server error" });
  }
};

exports.GetOneproduct = async(req,res) => {
    try{
        let productid = req.params.id
      let product = await Product.findById(productid)
      .populate({ path: "category", select: "CategoryName" })
      .populate({ path: "subCategory", select: "SubCategoryName" })
      .sort(sort)
        if(!product){
            return res.json({message : "product not found"})
        }
        return res.json({ message: "fatch product", product })
    }catch(error){
        console.log(error)
        return res.json({message :"server error"})
    }
}


exports.Updateproduct = async (req, res) => {
    try {
      let productId = req.params.id;
  
      let product = await Product.findById(productId);
      if (!product) {
        return res.json({ message: "Product is not found" });
      }
  
      let imagepath = product.ProductImages || [];
      if (req.files && req.files.length > 0) {
        if (product.ProductImages && product.ProductImages.length > 0) {
          product.ProductImages.forEach((img) => {
            let oldPath = path.join(__dirname, "..", img);
            try {
              fs.unlinkSync(oldPath);
            } catch (err) {
              console.log("Old image not found");
            }
          });
        }
        imagepath = req.files.map(file => `/upload/${file.filename}`);
      }
  
      let updatedProduct = await Product.findByIdAndUpdate(
        productId,
        {
          ...req.body,
          ProductImages: imagepath
        },
        { new: true }
      );
  
      return res.json({
        message: "Product updated successfully",
        updatedProduct
      });
  
    } catch (error) {
      console.log(error);
      return res.json({ message: "server error" });
    }
  };


exports.DeleteProduct = async(req,res) => {
    try{
        let productid = req.params.id
        let product = await Product.findById(productid)
        if(!product){
            return res.json({message :"Product is not found"})
        }

        product = await Product.findByIdAndDelete(productid, { isDelete: true })
        return res.json({ message: "Product delete Successful", product })
    }catch(error){
        console.log(error)
        return res.json({message: "server error"})
    }
}