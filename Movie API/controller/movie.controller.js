const Movie = require("../model/movie.model.js")
const fs = require("fs");
const path = require("path")



exports.AddMovie = async (req, res) => {
   try {
      let movie = await Movie.findOne({
         title: req.body.title,
         isDelete: false
      });

      if (movie) {
         return res.json({ message: "Movie Already Exist" });
      }

      let Imagepath = "";
      if (req.file) {
         Imagepath = `/uploads/${req.file.filename}`;
      }

      movie = await Movie.create({
         ...req.body,
         thumbnail: Imagepath
      });

      return res.json({ message: "Movie Add", movie });

   } catch (error) {
      console.log(error);  
      return res.json({ message: "Server Error" });
   }
};
exports.GetAllMovies = async(req,res) => {
    try{
     let movie = await Movie.find({isDelete:false})
     if(!movie){
        return res.json({message:"Movie is not Found"})
     }
     return res.json({message:"Fatched Movies",movie})
    }catch(error){
        console.log(error)
        return res.json({message:"server error"})
    }
}

exports.GetMovie = async(req,res) => {
    try{
        let movie = await Movie.findOne({
            _id: req.params.id,
            isDelete: false
        })
     if(!movie) {
        return res.json({message:"Movie Not found"})
     }
        return res.json({ message: "Fatched Movie", movie })
    }catch(error){
        console.log(error)
        return res.json({message: "Server Error"})
    }
}

exports.UpdateMovie = async (req, res) => {
    try {
        let movieId = req.params.id
        let movie = await Movie.findOne({
            _id: movieId,
            isDelete: false
        })
        if (!movie) {
            return res.json({ message: "Movie Not found " })
        }

        let thumbnailPath = movie.thumbnail
        if (req.file) {
            if (movie.thumbnail) {
                let Oldpatth = path.join(__dirname, "..", movie.thumbnail)
                try {
                    fs.unlinkSync(Oldpatth)
                } catch (err) {
                    console.log("Old image not found")
                }
            }
            thumbnailPath = `/upload/${req.file.filename}`;
        }
        let UpdateMovie = await Movie.findByIdAndUpdate(
            movieId,
            {
                ...req.body,
                thumbnail: thumbnailPath
            },
            {
                new: true
            }
        )
        return res.json({ message: "Movie Update Successful", UpdateMovie })
    } catch (error) {
        console.log(error)
        return res.json({ message: "Server Error" })
    }
}

exports.DeleteMovie = async (req, res) => {
    try {
        let movieId = req.params.id
        let movie = await Movie.findOne({
            _id: movieId,
            isDelete: false
        })
        if (!movie) {
            return res.json({ message: "Movie Not found " })
        }
        let UpdateMovie = await Movie.findByIdAndUpdate(
            movieId,
            {
                isDelete:true
            },
            {
                new: true
            }
        )
        return res.json({ message: "Movie Deleted", UpdateMovie })
    } catch (error) {
        console.log(error)
        return res.json({ message: "Server Error" })
    }
}

