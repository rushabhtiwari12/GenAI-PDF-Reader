require("dotenv").config()
const app = require("./src/app.js");
const connect2DB = require("./src/config/db.js");
const dns = require("dns");
const generateInterviewReport = require("./src/services/ai.service.js")
dns.setServers(["1.1.1.1","8.8.8.8"])


connect2DB();

app.listen(3000,()=>{
    console.log("Server is running on port 3000 ")
})