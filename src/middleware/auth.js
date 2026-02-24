const jwt= require("jsonwebtoken")
const env = require("../config/env")
const User= require("../models/User")

const auth=async(req, res, next) => {
const hdr=req.headers.authorization||"" 
  const tok = hdr.startsWith("Bearer ") ? hdr.slice(7) : null

  if(!tok) return res.status(401).json({message:"Authorization token is missing"})

  try{
      const payload = jwt.verify(tok, env.jwtSecret)
      let u= await User.findById(payload.userId).populate("role")

      if(!u){
        return res.status(401).json({message: "User no longer exists"})
      }

    req.user=u
        next()
  }catch(err){
    return res.status(401).json({message:"Invalid or expired token"})
  }
}

module.exports=auth
