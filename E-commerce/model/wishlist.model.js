const mongoose = require("mongoose");

const WishlistSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
         ref: "users"
    },
    items: [
       {
            productId: {
               type: mongoose.Schema.Types.ObjectId,
               ref: "Product"   
            }
        }
    ],
    isDelete: {
        type: Boolean,
        default: false
    }

});

const Wishlist = mongoose.model("Wishlist", WishlistSchema);
module.exports = Wishlist;

