const mongoose = require("mongoose");

const SubCategorySchema = new mongoose.Schema(
    {
        Subcategoryname: {
            type: String
        },

        CategoryId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category"
        },

        isdelete: {
            type: Boolean,
            default: false,
        },
    });

const SubCategory = mongoose.model("SubCategory", SubCategorySchema);

module.exports = SubCategory;