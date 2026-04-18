const express = require("express")
const routes = express.Router()

const { AddTheatre, GetTheaters, GetTheater, UpdateTheatre, DeleteTheatre } = require("../controller/theatre.controller.js")
const {verifyRole, verifytoken} = require("../middleware/varify.middleware.js")

routes.post("/Add-Treatre", verifytoken, verifyRole("admin"), AddTheatre)
routes.get("/Get-theatres", verifytoken, GetTheaters);
routes.get("/Get-theatre/:id", verifytoken, GetTheater);
routes.put("/update-theatre/:id", verifytoken, verifyRole("admin"), UpdateTheatre);
routes.delete("/delete-theatre/:id", verifytoken, verifyRole("admin"), GetTheater)

module.exports = routes

