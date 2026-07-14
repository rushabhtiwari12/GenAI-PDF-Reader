const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:[true,"Username is required"],
        unique:[true,"Username should be unique"]
    },

    email:{
        type:String,
        unique:[true, "email should be unique"],
        required:[true,"Email is required"]
    },

    password:{
        type:String,
        required:[true,"Enter the Password"]
    }
}, {
    timestamps:true
})

const userModel  = mongoose.model("users", userSchema);

module.exports = userModel;

