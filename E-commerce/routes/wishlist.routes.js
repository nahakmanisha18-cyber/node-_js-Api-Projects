const express = require("express")
const routes = express.Router()

const { AddWishlist, GetWishlist, RemoveWishlist } = require("../controller/wishlist.controller.js")
const { verifyToken } = require("../middleware/verifyToken.js")

//routes 
routes.post("/Add-Wishlist", verifyToken, AddWishlist)
routes.get("/Get-Wishlist", verifyToken, GetWishlist)
routes.put("/Remove-Wishlist", verifyToken, RemoveWishlist)

module.exports = routes