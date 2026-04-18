const mongoose = require("mongoose")
const Dbconnect = () => {
    mongoose.connect("mongodb://nahakmanisha18_db_user:manishamdb@ac-kyzfylq-shard-00-00.n4iafir.mongodb.net:27017,ac-kyzfylq-shard-00-01.n4iafir.mongodb.net:27017,ac-kyzfylq-shard-00-02.n4iafir.mongodb.net:27017/user_register?ssl=true&replicaSet=atlas-h3uq6b-shard-0&authSource=admin&appName=Cluster0")
    .then(() =>  {
       console.log("Database connected")
    })
    .catch(err => {
        console.log(err)
        console.log("Databse not connected")
    })
}
module.exports = Dbconnect;