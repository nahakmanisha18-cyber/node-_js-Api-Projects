const express = require("express")
const routes = express.Router()

const { Register, LoginUser, GetAlluser, Profile, UpdateProfile, DeleteProfile } = require("../controller/user.controller.js")
const {verifyRole, verifytoken} = require("../middleware/varify.middleware.js")
const UploadImage = require("../middleware/upload.middleware.js")  
const Validator = require("../middleware/validetor.middleware.js")

//routes:
routes.post("/register", UploadImage.single("profileImage"), Validator, Register);
routes.post("/log-in", LoginUser);
routes.get("/getAllprofile", verifytoken, verifyRole("admin"), GetAlluser);
routes.get("/profile", verifytoken, Profile);
routes.put("/profile-update", verifytoken, UpdateProfile)
routes.delete("/profile-delete", verifytoken, DeleteProfile)

module.exports = routes