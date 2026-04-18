const Subcategory = require("../model/subcategory.model")

exports.AddSubCategory = async (req, res) => {
    try {
        let subcategory = await Subcategory.findOne({ ...req.body, isdelete: false })
        if (subcategory) {
            return res.json({ message: "SubCategory Already Exist" })
        }

        subcategory = await Subcategory.create({
            ...req.body
        })
        return res.json({ message: "SubCategory Added Successfully", subcategory })
    } catch (error) {
        res.json({ message: "srever error", error })
    }
}

exports.getAllSubcategory = async(req,res) => {
    try{
        let subcategory = await Subcategory.find({ isdelete: false }).populate({ path: "CategoryId", select: "CategoryName" })
        return res.json ({message:"Fatched All Subcategory",subcategory})
    }catch(error){
        console.log(error)
        return res.json({message:"Server error"})
    }
}

exports.UpdateSubcategory = async(req,res) => {
    try{
        let subcategoryId = req.params.id;
        let subcategory = await Subcategory.findById(subcategoryId)
        if (!subcategory){
            return res.json({message : "Subcategory not found!"})
        }

        subcategory = await Subcategory.findByIdAndUpdate(
            subcategoryId,
            {
                ...req.body
            },
            { new: true }
        )
        return res.json({
            message: "Subcategory updated successfully",
            subcategory
        })
    }catch(error){
        console.log(error)
        return res.json({message: "server error"})
    }
}

exports.DeleteSubcategory = async (req, res) => {
    try {
        let subcategoryId = req.params.id;

        let subcategory = await Subcategory.findByIdAndDelete(subcategoryId)

        if (!subcategory) {
            return res.json({ message: "Subcategory not found!" })
        }

        return res.json({
            message: "Subcategory deleted successfully",
            subcategory
        })

    } catch (error) {
        console.log(error)
        return res.json({ message: "server error" })
    }
}