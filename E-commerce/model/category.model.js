const mongoose = require("mongoose");

const CategorySchema = new mongoose.Schema(
    {
        CategoryName: {
            type: String
        },

        CategoryImage: {
            type: String
        },

        isdelete: {
            type: Boolean,
            default: false,
        },
    });

const Category = mongoose.model("Category", CategorySchema);

module.exports = Category;