const jwt = require("jsonwebtoken")
const User = require("../model/user.model.js")

exports.verifytoken = async (req, res, next) => {
    try {
        let authorization = req.headers.authorization;

        if (!authorization) {
            return res.status(401).json({ message: "Authorization header missing" });
        }

        let token = authorization.split(" ")[1];

        let decoded;
        try {
            decoded = jwt.verify(token, "development");  
        } catch (err) {
            return res.status(401).json({ message: "Invalid Token" });
        }

        let user = await User.findById(decoded.userId);

        if (!user) {
            return res.status(401).json({ message: "User not found" });
        }

        req.user = user;
        req.user_id = decoded.userId;

        next();

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
}

exports.verifyRole = (...roles) => {
    return (req,res,next) => {
        if(!req.user){
            return res.json({ message: "User not found in request" })
        }

        if(roles.includes(req.user.role)) {
           next();
        }else{
            return res.json({message: "invalid role"})
        }
    }
}