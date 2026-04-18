const { body } = require("express-validator");

const Uservalidator = [
    body("username")
        .trim()
        .notEmpty().withMessage("Username is required")
        .isLength({ min: 3 }).withMessage("Username kam se kam 3 characters ka ho"),

    body("email")
        .trim()
        .notEmpty().withMessage("Email is required")
        .isEmail().withMessage("Sahi email format daalein (e.g. user@gmail.com)")
        .normalizeEmail(),

    body("password")
        .trim()
        .notEmpty().withMessage("Password is required")
        .isLength({ min: 6 }).withMessage("Password kam se kam 6 digits ka hona chahiye"),

    body("mobileNo")
        .trim()
        .notEmpty().withMessage("Mobile number is required")
        .isMobilePhone().withMessage("Sahi mobile number daalein")
];

module.exports = Uservalidator