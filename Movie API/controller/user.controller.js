const { validationResult } = require("express-validator")
const User  = require("../model/user.model")
const bcrypt = require("bcrypt")
const fs = require("fs")
const path = require("path")
const jwt = require("jsonwebtoken")

exports.Register = async(req,res) => {
    try{
        let user = await User.findOne({ email : req.body.email})
        if(user){
            return res.json({message:"User Already Exist"})
        }
        let error = validationResult(req)
        if(!error.isEmpty()){
            return res.json({ message: "Validation error", errors: error.array() })
        }
        
        let userImage = "";
        if(req.file){
            userImage = `/uploads/${req.file.filename}`;
        }

        let hashpasword = await bcrypt.hash(req.body.password,10)
        let users = await User.create({
            ...req.body,
            role: req.body.role || "user", 
            password: hashpasword,
            profileImage: userImage
        })
        return res.json({ message: "User Register", users })
    }catch(error){
        console.log(error)
        return res.json({message:"Server Error"})
    }
}

exports.LoginUser = async(req,res) => {
    try{
      let user = await User.findOne({email:req.body.email,isDelete : false})
      if(!user){
        return res.json({message:"User Not found"})
      }

      let match = await bcrypt.compare(req.body.password,user.password)
      if(!match){
        return res.json({message:"Password Not match"})
      }

      let Token = jwt.sign({userId:user._id},
        "development",
        {expiresIn:"1d"}
      )
        return res.status(200).json({ message: "Login success", Token });
    }catch(error){
        console.log(error)
        return res.json({message:"Server Error"})
    }
}
exports.GetAlluser  = async(req,res) => {
    try{
       let user = await User.find({isDelete:false})
      return res.json({ message: "Fatched All Users", user })
    }catch(error){
        console.log(error)
        return res.json({message: "Server Error"})
    }
}

exports.Profile = async (req, res) => {
    try {
        let userId = req.query.userId ? req.query.userId : req.user._id

        let user = await User.findById(userId)

        if (!user) {
            return res.json({ message: "User not Found" })
        }

        if (user.isDelete) {
            return res.json({ message: "User already Deleted" })
        }

        return res.json({ message: "user fetched", user })

    } catch (error) {
        console.log(error)
        return res.json({ message: "Server Error" })
    }
}

exports.UpdateProfile = async(req,res)  => {
    try{
      let userId = req.user._id
      let user = await User.findById(userId)
      if(!user) {
        return res.json({message : "User not found"})
      }

      let Imagepath = user.profileImage
      if(req.file){
        if(user.profileImage){
            let Oldpath  = path.join(__dirname,"..",user.profileImage)
            try{
                fs.unlinkSync(Oldpath)
            }catch(err){
                console.log("old file not found")
            }
        }
        Imagepath  = `/uploads/${req.file.filename}`
      }
      let updateUser = await User.findByIdAndUpdate(
        userId,
        {
            ...req.body,
            profileImage:Imagepath
        },
        { new: true }
      )
        return res.json({ message: "Profile update Successfull", updateUser })
    }catch(error){
        console.log(error)
        return res.json({mesage: "Server Error"})
    }
}

exports.DeleteProfile = async (req, res) => {
    try {
        let userId = req.user._id
        let user = await User.findById(userId)
        if (!user) {
            return res.json({ message: "User not found" })
        }
        if (user.isDelete) {
            return res.json({ message: "User already deleted" });
        }
        user = await User.findByIdAndUpdate(userId, { isDelete: true });

        return res.json({ message: "Profile deleted successfully" ,user });
    } catch (error) {
        console.log(error)
        return res.json({ mesage: "Server Error" })
    }
}

