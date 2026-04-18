const mongoose = require("mongoose");

const theatreSchema = new mongoose.Schema({
    theatreName: {
        type: String,
        required: true
    },
    location: String,
    totalSeats: Number,
    isDelete: {
        type:Boolean,
        default:false
    }

}, { timestamps: true });

module.exports = mongoose.model("Theatre", theatreSchema);