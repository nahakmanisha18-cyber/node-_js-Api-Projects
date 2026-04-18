const mongoose = require("mongoose");

const CartSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users"
  },

  items: [
    {
      productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product"   
      },
      quantity: {
        type: Number,
        default: 1
      }
    }
  ],


 totalAmount: {
    type: Number,
    default: 0
  },

  isDelete: {
    type: Boolean,
    default: false
  }

});

const Cart = mongoose.model("carts", CartSchema);
module.exports = Cart;

