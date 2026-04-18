const User = require("../model/user.model.js")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const fs = require("fs")
const path = require("path")

exports.register = async (req, res) => {
    try {
        let user = await User.findOne({ email: req.body.email })
        if (user) {
            return res.json({ message: "User Already exist" })
        }

        let Imagepath = "";
        if (req.file) {
            Imagepath = `/upload/${req.file.filename}`
        }

        let hashpasword = await bcrypt.hash(req.body.password, 10)
        let users = await User.create({
            ...req.body,
            password: hashpasword,
            profileImage: Imagepath
        })
        return res.json({ message: "User Register", users })
    } catch (err) {
        console.log(err)
        console.log("server is  error")
    }
}

exports.LoginUser = async (req, res) => {
    try{
        let user = await User.findOne({ email: req.body.email, isDelete: false });

        if (!user) {
            return res.json({ message: "user not found" });
        }

        let match = await bcrypt.compare(req.body.password, user.password);

        if (!match) {
            return res.json({ message: "invalid password" });
        }

        let token = jwt.sign({ userId: user._id },
            "development",
            { expiresIn: "1d" }
        );

        return res.status(200).json({ message: "Login success", token });
    }catch(err){
        console.log(err)
        return res.status(500).json({message:"Server Error"})
    }
    
};

exports.getAllUsers = async(req,res) => {
    try{
      let users = await User.find({isDelete:false});
      return res.json({message:"fetch all use",users})
    }catch(err){
      console.log(err)
        return res.status(500).json({ message: "Server Error"})
    }
}

exports.getprofile = async (req, res) => {
    try {
        let userId = req.query.userId ? req.query.userId : req.user_id;

        let user = await User.findById(userId);

        if (!user) {
            return res.json({ message: "User not found" });
        }

        if (user.isDelete) {
            return res.json({ message: "User already deleted" });
        }

        return res.json({ message: "fetch profile", user });

    } catch (err) {
        console.log(err);
        return res.json({ message: "server error!" });
    }
}
exports.UpdateProfile = async (req, res) => {
    try {
        let userId = req.user_id;

        let user = await User.findById(userId);

        if (!user) {
            return res.json({ message: "User not found" });
        }

        let Imagepath = user.profileImage;

        if (req.file) {
            if (user.profileImage) {
                let oldPath = path.join(__dirname, "..", user.profileImage);
                try {
                    fs.unlinkSync(oldPath);
                } catch (err) {
                    console.log("Old file not found");
                }
            }
            Imagepath = `/upload/${req.file.filename}`;
        }

        let updatedUser = await User.findByIdAndUpdate(
            userId,
            {
                ...req.body,
                profileImage: Imagepath
            },
            { new: true }
        );

        return res.json({ message: "Profile updated successfully", updatedUser });

    } catch (err) {
        console.log(err);
        return res.json({ message: "Server error" });
    }
};

exports.DeleteProfile = async (req, res) => {
    try {
        let userId = req.user_id; 

        let user = await User.findById(userId);

        if (!user) {
            return res.json({ message: "User not found" });
        }

        if (user.isDelete) {
            return res.json({ message: "User already deleted" });
        }
         user =  await User.findByIdAndUpdate(userId, { isDelete: true });

        return res.json({ message: "Profile deleted successfully", user });

    } catch (err) {
        console.log(err);
        return res.json({ message: "Server error" });
    }
};