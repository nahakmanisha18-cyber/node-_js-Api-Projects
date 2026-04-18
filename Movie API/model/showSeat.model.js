const mongoose = require("mongoose");

const showSeatSchema = new mongoose.Schema({
    showId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Show",
        required: true
    },

    seatNumber: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: ["AVAILABLE", "BOOKED"],
        default: "AVAILABLE"
    },

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    }

}, { timestamps: true });

module.exports = mongoose.model("ShowSeat", showSeatSchema);