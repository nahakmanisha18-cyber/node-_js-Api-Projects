const Category = require("../model/category.model")
const Subcategory = require("../model/subcategory.model")

exports.AddCategory = async(req,res) => {
    try{
       let category = await Category.findOne({CategoryName: req.body.CategoryName, isdelete:false})
       if (category){
          return res.json({message:"Category Already Exist"})
       }

       let Imagepath =""
       if(req.file){
        Imagepath = `/upload/${req.file.filename}`;
       }

       category  = await Category.create({
        ...req.body,
        CategoryImage : Imagepath
       })
        return res.json({message: "Category Added Successfully",category})
    }catch(error){
      res.json({message : "srever error",error})
    }
}

exports.getAllcategory = async(req,res) => {
  try{
    // let category = await Category.find({isdelete:false})
    // let subcategory = await Subcategory.find({ isdelete: false }).populate({ path: "CategoryId", select: "CategoryName" })

    let categories = await Category.aggregate([
      {
        $lookup: {
          from: "subcategories",
          localField: "_id",
          foreignField: "CategoryId", 
          as: "subcategories"
        }
      },
      {
        $project: {
          _id: 1,
          CategoryName: 1,
          CategoryImage: 1,
          subcategories: {
            _id: 1,
            Subcategoryname: 1
          }
        }
      }
    ])
    // return res.json({ message: "Category fatched", category, subcategory })
    return res.json({ message: "Category fatched", categories })
  }catch(err){
    console.log(err)
    return res.json({message:"server error"})
  }
}

exports.UpdateCategory = async (req, res) => {
  try {
    let categoryId = req.params.id;
    let category = await Category.findById(categoryId);
    if (!category) {
      return res.json({ message: "Category not found" });
    }
    let Imagepath = category.CategoryImage;
    if (req.file) {
      if (category.CategoryImage) {
        let oldPath = path.join(__dirname, "..", category.CategoryImage);
        try {
          fs.unlinkSync(oldPath);
        } catch (err) {
          console.log("Old file not found");
        }
      }
      Imagepath = `/upload/${req.file.filename}`;
    }
    let updatedCategory = await Category.findByIdAndUpdate(
      categoryId,
      {
        ...req.body,
        CategoryImage: Imagepath
      },
      { new: true }
    );
    return res.json({
      message: "Category updated successfully",
      updatedCategory
    });
  } catch (error) {
    console.log(error);
    return res.json({ message: "server error" });
  }
};


exports.Deletecategory = async(req,res) => {
  try{
     let categoryId = req.params.id
     let category = await Category.findById(categoryId)
     if(!category){
        return res.json({message : "Category Already deleted"})
     }
    category = await Category.findByIdAndDelete(categoryId)
    return res.json({ message: "Category deleted Successful", category })
  }catch(error){
    console.log(error)
    return res.json({message : "server error"})
  }
}