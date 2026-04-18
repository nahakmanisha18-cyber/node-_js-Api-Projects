const express = require("express")
const routes = express.Router()

routes.use("/user", require("./user.routes.js"))
routes.use("/movie", require("./movie.routes.js"))
routes.use("/theatre",require("./theatre.routes.js"))
routes.use("/show", require("./show.routes.js"))
routes.use("/seat", require("./seat.routes.js"))

module.exports = routes