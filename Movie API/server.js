const express = require("express")
const App  = express()
const port = 3254;

//Data base:
const Db = require("./config/Dbconnect.js")
Db();

App.use(express.json())
App.use(express.urlencoded())

//Routes
App.use("/Movie_Api",require("./routes/index.routes.js"))

App.listen(port,() => {
    console.log(`Server Connect on http://localhost:${port}`)
})