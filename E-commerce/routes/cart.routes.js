const express = require("express")
const routes = express.Router()

const { AddTocart, GetAllcart, Removefromcart } = require("../controller/cart.controller.js")
const { verifyToken } = require("../middleware/verifyToken.js")

//routes 
routes.post("/Add-cart", verifyToken, AddTocart)
routes.get("/Get-cart", verifyToken, GetAllcart)
routes.put("/Remove-cart", verifyToken, Removefromcart)


module.exports = routes