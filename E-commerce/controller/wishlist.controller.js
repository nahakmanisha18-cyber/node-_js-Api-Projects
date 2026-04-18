const Wishlist = require("../model/wishlist.model")
const Product = require("../model/product.model")

exports.AddWishlist = async (req, res) => {
    try {
        let userId = req.user._id;
        let productId = req.body.productId;

        let product = await Product.findById(productId);
        if (!product) {
            return res.json({ message: "Product not found" });
        }

        let wishlist = await Wishlist.findOne({ userId });

        if (!wishlist) {
            wishlist = await Wishlist.create({
                userId,
                items: [{ productId }]
            });
            return res.json({ message: "Wishlist created & product added", wishlist });
        }

        let exist = wishlist.items.find(
            (item) => item.productId.toString() === productId
        );

        if (exist) {
            return res.json({ message: "Product already exists" });
        }

        wishlist = await Wishlist.findOneAndUpdate(
            { userId },
            {
                $push: { items: { productId } }
            },
            { new: true }
        );
        wishlist = await Wishlist.findOne({ userId })
        .populate({
            path: "items.productId",
            select: "title price productImage"
        });
    
        return res.json({ message: "Product added to wishlist", wishlist });

    } catch (error) {
        console.log(error);
        return res.json({ message: "Server Error" });
    }
};

exports.GetWishlist = async(req,res) => {
    try{
        let wishlist = await Wishlist.findOne({ userId: req.user._id })
            .populate({
                path: "items.productId",
                select: "title price productImage"
            });

        return res.json({ message: "Fatched wishlist", wishlist });
       
    }catch(error){
        console.log(error)
        return res.json({message : "Server Error"})
    }
}

exports.RemoveWishlist = async (req, res) => {
    try {
        let userId = req.user._id;
        let productId = req.body.productId;

        let wishlist = await Wishlist.findOne({ userId }).populate({
            path: "items.productId",
            select: "price title"
        });

        if (!wishlist) {
            return res.json({ message: "Wishlist not found" });
        }

        let removeItem = wishlist.items.find(
            (item) => item.productId._id.toString() === productId
        );

        if (!removeItem) {
            return res.json({ message: "Product not found in wishlist" });
        }

        wishlist = await Wishlist.findOneAndUpdate(
            { userId },
            {
                $pull: { items: { productId } }
            },
            { new: true }
        ).populate({
            path: "items.productId",
            select: "title price productImage"
        });

        return res.json({ message: "Product removed from wishlist", wishlist });

    } catch (error) {
        console.log(error);
        return res.json({ message: "Server error" });
    }
};