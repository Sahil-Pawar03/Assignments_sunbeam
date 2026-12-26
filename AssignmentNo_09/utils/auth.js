const jwt=require('jsonwebtoken')
const dotenv=require('dotenv').config()

const {success,error}=require('./apiResponse')

const authenticate=(req,res,next)=>{
    const token=req.headers.authorization?.split(" ")[1]

    if(!token){
        res.json(error("Invalid token"))
        return
    }

    req.user=jwt.verify(token,process.env.JWT_SECREAT_KEY)
    console.log("New req=",req.url ,"by user ",req.user)

    next()
}

module.exports={authenticate}