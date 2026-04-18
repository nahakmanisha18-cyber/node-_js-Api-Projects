const ShowSeat = require("../model/showSeat.model.js");
const Show = require("../model/show.model.js");

exports.CreateSeats = async (req, res) => {
    try {
        let { showId, seats } = req.body;

        if (!showId || !Array.isArray(seats) || seats.length === 0) {
            return res.status(400).json({ message: "ShowId and seats array are required!" });
        }

        let show = await Show.findById(showId);
        if (!show) return res.status(404).json({ message: "Show not found!" });

        let existingSeats = await ShowSeat.findOne({ showId });
        if (existingSeats) return res.status(400).json({ message: "Seats are already created!" });

        let seatData = seats.map(seat => ({
            showId,
            seatNumber: seat,
            status: "AVAILABLE"
        }));

        await ShowSeat.insertMany(seatData);

        return res.status(201).json({
            message: "Seats created successfully",
            total: seatData.length
        });

    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};


exports.getSeats = async (req, res) => {
    try {
        let { showId } = req.params;

        let seats = await ShowSeat.find({ showId })
            .populate({
                path: "userId",
                select: "username"
            })
            .populate({
                path: 'showId',
                select: "showTime ticketPrice",
                populate: [
                    { path: 'movieId', select: 'title thumbnail' },
                    { path: 'theatreId', select: 'name location' }
                ]
            });

        if (!seats || seats.length === 0) {
            return res.status(404).json({ message: "No seats found!" });
        }

        return res.status(200).json({ success: true, seats });

    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};


exports.bookSeat = async (req, res) => {
    try {
        let { seatId } = req.params;
        let userId = req.user.id;

        let seat = await ShowSeat.findById(seatId);
        if (!seat) return res.status(404).json({ message: "Seat not found!" });

        if (seat.status === "BOOKED") {
            return res.status(400).json({ message: "This seat is already booked!" });
        }

        seat.status = "BOOKED";
        seat.userId = userId;
        await seat.save();

        const bookedSeatDetails = await ShowSeat.findById(seat._id)
            .populate({
                path: "userId",
                select: "username"
            })
            .populate({
                path: "showId",
                select: "showTime ticketPrice",
                populate: [
                    { path: "movieId", select: "title" },
                    { path: "theatreId", select: "theatreName" }
                ]
            });

        return res.status(200).json({
            message: "Seat booked successfully!",
            seat: bookedSeatDetails
        });

    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};

exports.cancelSeat = async (req, res) => {
    try {
        let { seatId } = req.params;
        let userId = req.user.id;

        let seat = await ShowSeat.findById(seatId);
        if (!seat) return res.status(404).json({ message: "Seat not found!" });

        if (!seat.userId || seat.userId.toString() !== userId) {
            return res.status(403).json({ message: "You are not allowed to cancel this seat!" });
        }

        seat.status = "AVAILABLE";
        seat.userId = null;
        await seat.save();

        const cancelledSeatDetails = await ShowSeat.findById(seatId)
            .populate({
                path: "showId",
                select: "showTime ticketPrice",
                populate: [
                    { path: "movieId", select: "title" },
                    { path: "theatreId", select: "name location" }
                ]
            });

        return res.status(200).json({
            message: "Booking cancelled successfully!",
            seat: cancelledSeatDetails
        });

    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};