const Show = require("../model/show.model")

exports.AddShow = async (req, res) => {
    try {
        let show = await Show.create({
            ...req.body
        });
        if (!show) {
            return res.status(400).json({ message: "Show not created" });
        }

        let fullShow = await Show.findById(show._id)
            .populate("movieId", "title")
            .populate("theatreId", "theatreName");

        return res.json({
            message: "Show Added",
            show: fullShow
        });

    } catch (error) {
        console.log(error);
        return res.json({ message: "Server Error" });
    }
};

exports.GetAllShows = async (req, res) => {
    try {

        let shows = await Show.find({ isDelete: false })
            .populate("movieId", "title")
            .populate("theatreId", "theatreName");

        return res.json({
            message: "Fetched All Shows",
            shows
        });

    } catch (error) {
        console.log(error);
        return res.json({ message: "Server Error" });
    }
};

exports.GetShow = async (req, res) => {
    try {

        let show = await Show.findOne({
            _id: req.params.id,
            isDelete: false
        })
            .populate("movieId", "title")
            .populate("theatreId", "theatreName");

        if (!show) {
            return res.json({ message: "Show Not Found" });
        }

        return res.json({
            message: "Fetched Show",
            show
        });

    } catch (error) {
        console.log(error);
        return res.json({ message: "Server Error" });
    }
};

exports.UpdateShow = async (req, res) => {
    try {

        let show = await Show.findOne({
            _id: req.params.id,
            isDelete: false
        });

        if (!show) {
            return res.json({ message: "Show Not Found or Deleted" });
        }

        show = await Show.findByIdAndUpdate(
            req.params.id,
            req.body,
            { returnDocument: "after" }
        )
            .populate("movieId", "title")
            .populate("theatreId", "theatreName");

        return res.json({
            message: "Show Updated",
            show
        });

    } catch (error) {
        console.log(error);
        return res.json({ message: "Server Error" });
    }
};

exports.DeleteShow = async (req, res) => {
    try {

        let show = await Show.findById(req.params.id);

        if (!show) {
            return res.json({ message: "Show Not Found" });
        }

        if (show.isDelete) {
            return res.json({ message: "Already Deleted" });
        }

        await Show.findByIdAndUpdate(req.params.id, {
            isDelete: true
        });

        return res.json({
            message: "Show Deleted Successfully"
        });

    } catch (error) {
        console.log(error);
        return res.json({ message: "Server Error" });
    }
};