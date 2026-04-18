const express = require("express")
const server = express()
const port = 2365;

//database connectt
const Db = require("./config/Dbconnect.js")
Db();

server.use(express.json())
server.use(express.urlencoded())

//routes
server.use("/Api", require("./routes/index.routes.js"))

server.listen(port, () => {
    console.log(`server is create http://localhost:${port}`)
})
