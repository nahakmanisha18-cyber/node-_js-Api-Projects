const express = require("express")
const routes = express.Router()

const { AddMovie, GetAllMovies, GetMovie, UpdateMovie, DeleteMovie } = require("../controller/movie.controller.js")
const UploadImage = require("../middleware/upload.middleware.js")
const {verifyRole,verifytoken} = require("../middleware/varify.middleware.js")

routes.post("/Add-movie", verifytoken, verifyRole("admin"), UploadImage.single("thumbnail"), AddMovie)
routes.get("/Get-movies", verifytoken, GetAllMovies);
routes.get("/Get-movie/:id", verifytoken, GetMovie);
routes.put("/Update-movie/:id", verifytoken, verifyRole("admin"), UploadImage.single("thumbnail"), UpdateMovie)
routes.delete("/Delete-movie/:id", verifytoken, verifyRole("admin"), DeleteMovie)

module.exports = routes

