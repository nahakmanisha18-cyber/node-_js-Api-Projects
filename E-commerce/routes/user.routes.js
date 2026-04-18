const express = require("express")
const routes = express.Router();

const uploadImage = require("../middleware/upload.middleware.js")
const { getAllUsers, getprofile, UpdateProfile, DeleteProfile }  = require("../controller/user.controller.js")
const {verifyToken} = require("../middleware/verifyToken.js");

//routes
routes.get("/all-users", verifyToken, getAllUsers);
routes.get("/profile", verifyToken, uploadImage.single("profileImage"),getprofile);
routes.put("/Update", verifyToken, UpdateProfile)
routes.delete("/delete", verifyToken, DeleteProfile)

module.exports = routes;