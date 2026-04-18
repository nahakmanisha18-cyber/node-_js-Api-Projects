const express = require("express");
const routes = express.Router();

const { Addproduct, GetAllproduct, Updateproduct, DeleteProduct } = require("../controller/product.controller.js")
const {verifyToken,verifyRole} = require("../middleware/verifyToken.js")
const uploadImage = require("../middleware/upload.middleware.js")

//routes
routes.post("/Add-product", verifyToken, verifyRole("admin"), uploadImage.array("ProductImages"), Addproduct)
routes.get("/Get-products", verifyToken, GetAllproduct)
routes.get("/Get-product/:id", verifyToken, GetAllproduct)
routes.put("/Update/:id", verifyRole("admin"), uploadImage.array("ProductImages"), Updateproduct)
routes.delete("/delete-product/:id", verifyToken, DeleteProduct)

module.exports = routes