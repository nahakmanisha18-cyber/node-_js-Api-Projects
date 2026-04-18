const Theatre = require("../model/theater.model.js") 

exports.AddTheatre = async(req,res) => {
    try{
        let theatre = await Theatre.findOne({ theatreName: req.body.theatreName ,isDelete:false})
        if (theatre){
            return res.json({message:"Treater Already Exist"})
        }
        theatre = await Theatre.create({
            ...req.body
        })
        return res.json({ message: "Treater Added", theatre })
    }catch(error){
        console.log(error)
        return res.json({messsage:"Server Error"})
    }
}

exports.GetTheaters = async(req,res) => {
    try {
        let theatre = await Theatre.find({isDelete: false })
        if (!theatre) {
            return res.json({ message: "Theatre is not Found" })
        }
        return res.json({ message: "Fatched Treater", theatre })
    } catch (error) {
        console.log(error)
        return res.json({ messsage: "Server Error" })
    }
}

exports.GetTheater = async (req, res) => {
    try {
        let theatre = await Theatre.findOne({
            _id: req.params.id,
            isDelete: false   
        })
        if (!theatre) {
            return res.json({ message: "Theatre is not Found" })
        }
        return res.json({ message: "Fetched Theatre", theatre })
    } catch (error) {
        console.log(error)
        return res.json({ message: "Server Error" })
    }
}

exports.UpdateTheatre = async (req, res) => {
    try {
        let theatre = await Theatre.findOne({
            _id: req.params.id,
            isDelete: false   
        })
        if (!theatre) {
            return res.json({ message: "Theatre is not Found" })
        }
        theatre = await Theatre.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )
        return res.json({ message: "Update Theatre", theatre })
    } catch (error) {
        console.log(error)
        return res.json({ message: "Server Error" })
    }
}
exports.DeleteTheatre = async (req, res) => {
    try {
        let theatre = await Theatre.findOne({
            _id: req.params.id,
            isDelete: false   
        })
        if (!theatre) {
            return res.json({ message: "Theatre is not Found or Already Deleted" })
        }
        theatre = await Theatre.findByIdAndUpdate(
            req.params.id,
            { isDelete: true },
            { new: true }
        )
        return res.json({ message: "Delete Theatre", theatre })
    } catch (error) {
        console.log(error)
        return res.json({ message: "Server Error" })
    }
}