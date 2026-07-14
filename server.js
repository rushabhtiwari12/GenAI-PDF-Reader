require("dotenv").config()
const app = requires("./src/app.js");

app.list(3000,()=>{
    console.log("Server is running on port 3000 ")
})