const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
    {
        title: {
            type: String,
        },

        description: {
            type: String,
        },

        price: {
            type: Number,
        },

        quantity: {   
            type: Number,
            default: 0,
        },

        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
        },

        subCategory: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SubCategory",
        },

        ProductImages: {
            type: [String],
            default: [],
        },

        isdelete: {
            type: Boolean,
            default: false,
        },
    });

const Product = mongoose.model("Product", ProductSchema);

module.exports = Product;