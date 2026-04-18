const mongoose = require("mongoose")

const UserSchema = mongoose.Schema({
    firstname:{ 
        type:String
    },
    lastname: {
        type: String
    },
    password: {
        type: String
    },
    email: {
        type: String
    },
    mobileNo: {
        type: String
    },
    profileImage: {
        type: String
    },
    gender: {
        type: String,
        enum :["male","female"]
    },
    role: {
        type: String,
        enum:["user","admin"],
        default: "user"
    },
    isDelete:{
        type:Boolean,
        default:false
    }
},{
    timestamps:true,
    versionKey: false
})

const users = mongoose.model("users", UserSchema)
module.exports = users