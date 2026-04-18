const express = require("express")
const routes = express.Router()

const { CreateSeats, getSeats, bookSeat, cancelSeat } = require("../controller/seat.controller.js")
const { verifyRole, verifytoken } = require("../middleware/varify.middleware.js")

routes.post("/create-seats", verifytoken, verifyRole("admin"), CreateSeats);
routes.get("/get-seats/:showId", verifytoken, getSeats);
routes.put("/book-seat/:seatId", verifytoken, bookSeat);
routes.put("/cancel-seat/:seatId", verifytoken, cancelSeat);
module.exports = routes