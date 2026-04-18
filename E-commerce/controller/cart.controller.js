const Cart = require("../model/cart.model.js")
const Product = require("../model/product.model.js")

exports.AddTocart = async (req, res) => {
    try {
        let userId = req.user._id;

        let product = await Product.findById(req.body.productId);
        if (!product) {
            return res.json({ message: "Product not found" });
        }

        let price = product.price;
        let quantity = req.body.quantity || 1;

        let cart = await Cart.findOne({ userId });

        if (!cart) {
            cart = await Cart.create({
                userId,
                items: [
                    {
                        productId: req.body.productId,
                        quantity
                    }
                ],
                totalAmount: price * quantity
            });
        } else {
            let cartItem = cart.items.find(
                (item) => item.productId.toString() == req.body.productId
             );

            if (!cartItem) {
                cart = await Cart.findOneAndUpdate(
                    { userId },
                    {
                        $push: {
                            items: {
                                productId: req.body.productId,
                                quantity
                            }
                        },
                        $inc: {
                            totalAmount: price * quantity
                        }
                    },
                    { new: true }
                );
            } else {
                cart = await Cart.findOneAndUpdate(
                    { userId, "items.productId": req.body.productId },
                    {
                        $inc: {
                            totalAmount: price * quantity,
                            "items.$.quantity": quantity
                        }
                    },
                    { new: true }
                );
            }
        }

        cart = await Cart.findOne({ userId }).populate({
            path: "items.productId",
            select: "title price productImage"
        });

        return res.json({ message: "Cart Added", cart });

    } catch (error) {
        console.log(error);
        return res.json({ message: "server error" });
    }
  };

exports.GetAllcart = async(req,res) => {
    try{
        let cart = await Cart.findOne({userId:req.user._id}).populate({
            path:"items.productId",
            select:"title price productImage"
        })
        return res.json({message:"faatched cart",cart})
    }catch(error){
        console.log(error)
        return res.json({message:"server error"})
    }
}
exports.Removefromcart = async(req,res) => {
    try{
       let userId = req.user._id
       let productId = req.body.productId
       let cart = await Cart.findOne({userId : userId}).populate({
        path: "items.productId",
        select: "price title"
       })

       if(!cart){
         return res.json({message : "cart not found"})
       }else{
         let RemoveItem = cart.items.find((item) => item.productId._id.toString() == productId)
         if(!RemoveItem){
            return res.json({message: "product not found in cart"})
         }
         let RemovePrice = RemoveItem.productId.price * RemoveItem.quantity
         cart = await Cart.findOneAndUpdate(
            {userId : userId}, 
            {
                $pull: {
                    items: { productId: req.body.productId }
                },
                $inc: {
                    totalAmount: -RemovePrice
                }
            },
            { new: true }
        );
       }
       return res.json({message : "product removed from cart", cart})
    }catch(error){
        console.log(error)
        return res.json({message : "server error"})
    }
}