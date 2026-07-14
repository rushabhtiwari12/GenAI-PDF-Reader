require("dotenv").config()
const mongoose = require("mongoose");

async function connect2DB(){
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Database connected sucessfully");
    }catch(err){
        console.log("Database failed to connect",err);
    }
}

module.exports = connect2DB;

