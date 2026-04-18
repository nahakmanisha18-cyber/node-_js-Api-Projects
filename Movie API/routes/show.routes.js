const express = require("express")
const routes = express.Router()

const { AddShow, GetAllShows, GetShow, UpdateShow, DeleteShow } = require("../controller/show.controller.js")
const {verifyRole, verifytoken} = require("../middleware/varify.middleware.js")

routes.post("/Add-show", verifytoken, verifyRole("admin"), AddShow)
routes.get("/Get-shows", verifytoken, GetAllShows);
routes.get("/Get-show/:id", verifytoken, GetShow);
routes.put("/Update-show/:id", verifytoken, verifyRole("admin"), UpdateShow);
routes.delete("/delete-show/:id", verifytoken, verifyRole("admin"), DeleteShow);

module.exports = routes

