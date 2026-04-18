const express = require("express");
const routes = express.Router();

const { AddSubCategory, getAllSubcategory, UpdateSubcategory, DeleteSubcategory } = require("../controller/Subcategory.controller")
const { verifyToken, verifyRole } = require("../middleware/verifyToken")

//routes
routes.post("/Add-SubCategory", verifyToken, verifyRole("admin"), AddSubCategory)
routes.get("/get-Allsubcategory", verifyToken, getAllSubcategory)
routes.put("/UpdateSubcategory/:id", verifyToken, verifyRole("admin"), UpdateSubcategory)
routes.delete("/deleteSubcategory/:id", verifyToken, verifyRole("admin"), DeleteSubcategory)


module.exports = routes