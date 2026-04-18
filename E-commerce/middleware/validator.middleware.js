const {body} = require("express-validator")

const Uservalidaator = [
    body("firstname").trim().notEmpty().withMessage("Frist name is Require"),
    body("lastname").trim().notEmpty().withMessage("last name is Require"),
    body("password").trim().notEmpty().withMessage("password is Require"),
    body("email").trim().notEmpty().withMessage("Email is Require"),
    body("mobileNo").trim().notEmpty().withMessage("mobile no is Require"),
    body("gender").trim().notEmpty().withMessage("gender is Require"),
] 

module.exports = Uservalidaator