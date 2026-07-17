const tokenBlacklistModel = require("../models/blacklist.model");
const jwt = require("jsonwebtoken")

async function authUser(req,res,next){
    const token = req.cookies.token;

if(!token){
    return res.status(400).json({
        message:"Token is not present"
    })
}
const isTokenBlacklisted =await tokenBlacklistModel.findOne({
    token
})


if(isTokenBlacklisted){
    return res.status(400).json({
        message:"Invalid token"
    }) 
}
try {
    const decoded = jwt.verify(token,process.env.JWT_SECRET)
    req.user = decoded;
    console.log("Auth middleware")
    next();

} catch (error) {
      return res.status(401).json({
            message: "Invalid token."
            
        })
}
}
module.exports = {authUser};