const cookie = require("cookie-parser");
const userModel= require("../models/user.model.js");
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const tokenBlacklistModel = require("../models/blacklist.model.js")

async function registerUserController(req,res){
    const{username, email,password} = req.body;

    if(!username || !email || !password){
        return res.status(400).json({
            message:"Please provide a username, email and password"
        })
    }
    
    const isUserAlreadyExist = await userModel.findOne({
        $or:[{username},{email} ]
    })

    if(isUserAlreadyExist){
        return res.status(400).json({
            message:"Account already exist with these username or email"
        })
    }

    const hash =await bcrypt.hash(password, 10)

    const user = await userModel.create({
        username,
        email,
        password:hash
    })


    const token = jwt.sign(
        {id:user._id, username:user.username},
         process.env.JWT_SECRET,
         {expiresIn:"1d"}
    )

    res.cookie("token", token, {
    httpOnly: true
    })

    return res.status(201).json({
        message:"user registered successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email,
        
        }
    })

}
async function loginUserController(req,res){
    const {email, password} = req.body;

    if(!email || !password){
        return res.status(400).json({
            message:"Email and Password is required for login purpose"
        })
    }

    const user = await userModel.findOne({
        email
    })

    if(!user){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }
    const isPasswordValid = await bcrypt.compare(password,user.password);

    if(!isPasswordValid){
        return res.staus(400).json({
            message:"Invalid email  or password"
        })
    }
    const token = jwt.sign(
        {
            id:user.id, username:user.username
        }, process.env.JWT_SECRET, {expiresIn:"1d"}
    )

    res.cookie("token",token)
    res.status(200).json({
        message:"User has  successfully logged in",
        id:user._id,
        username:user.username,
        email:user.email
    })
}

async function logoutUserController(req, res){
    const token = req.cookies.token;

    if(!token){
        return res.status(400).json({
            messgae:"user is not logged in"
        })
    }
    if (token) {
        await tokenBlacklistModel.create({ token })
    }

    res.clearCookie("token");

    res.status(201).json({
        message:"User logged out Successfully"
    })

}

async function getMeController(req, res) {

    const user = await userModel.findById(req.user.id)



    res.status(200).json({
        message: "User details fetched successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })

}
module.exports = {
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeController
}