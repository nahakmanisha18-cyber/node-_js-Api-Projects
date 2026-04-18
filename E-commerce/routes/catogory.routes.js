const express = require("express");
const routes = express.Router();

const { verifyToken, verifyRole } = require("../middleware/verifyToken.js")
const uploadImage = require("../middleware/upload.middleware.js")
const { AddCategory, getAllcategory, UpdateCategory, Deletecategory } = require("../controller/category.controller.js")

//routes
routes.post("/Add-category", verifyToken, verifyRole("admin"), uploadImage.single("CategoryImage"), AddCategory)
routes.get("/get-categoies", verifyToken, getAllcategory)
routes.put("/Update-category/:id", verifyToken, verifyRole("admin"), uploadImage.single("CategoryImage"), UpdateCategory)
routes.delete("/Delete-category/:id", verifyToken, verifyRole("admin"), Deletecategory)

module.exports = routes;