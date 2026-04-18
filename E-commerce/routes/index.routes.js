const express = require("express");
const routes = express.Router();

const controller = require("../controller/user.controller.js")
const UploadImage = require("../middleware/upload.middleware.js")
const Uservalidation = require("../middleware/validator.middleware.js");

routes.post("/register", UploadImage.single("profileImage"),Uservalidation,controller.register)
routes.post("/login", Uservalidation, controller.LoginUser)

routes.use("/user",require("./user.routes.js"))
routes.use("/category", require("./catogory.routes.js"))
routes.use("/subcategory", require("./subcategory.routes.js"))
routes.use("/product",require("./product.routes.js"))
routes.use("/cart", require("./cart.routes.js"))
routes.use("/wishlist",require("./wishlist.routes.js"))

module.exports = routes;
