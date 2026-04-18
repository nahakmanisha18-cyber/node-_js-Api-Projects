const jwt = require("jsonwebtoken");
const User = require("../model/user.model.js");

exports.verifyToken = async (req, res, next) => {
    try {
        let authorization = req.headers.authorization;

        if (!authorization) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        let token = authorization.split(" ")[1];

        let { userId } = jwt.verify(token, "development");

        let user = await User.findById(userId);

        if (!user) {
            return res.status(401).json({ message: "Invalid token" });
        }

        // 🔥 IMPORTANT FIX
        req.user = user;     // ✅ add this
        req.user_id = userId;

        next();

    } catch (err) {
        console.log(err);
        return res.status(401).json({ message: "Token error" });
    }
};

exports.verifyRole = (...roles) => {
    return (req, res, next) => {

        if (!req.user) {
            return res.json({ message: "User not found in request" });
        }

        if (roles.includes(req.user.role)) {
            next();
        } else {
            res.json({ message: "Invalid role" });
        }
    };
};