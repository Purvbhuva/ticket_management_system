const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const env = require("../config/env")
const User= require("../models/User")
const asyncHandler = require("../middleware/asyncHandler")

const login = asyncHandler(async(req, res) => {
const {email, password}=req.body

  if(!email || !password){
    return res.status(400).json({message: "Email and password are required"})
  }

      let temp = await User.findOne ({email}).populate("role")
  if(!temp) return res.status(401).json({message: "Invalid email or password"})

  const x = await bcrypt.compare(password, temp.password)
  if(!x){
      return res.status(401).json({message: "Invalid email or password"})
  }

  const token=jwt.sign(
    {userId: temp._id, role:temp.role.name},
    env.jwtSecret,
    {expiresIn: env.jwtExpiresIn}
  )

  let my_user123 = {
      id:temp._id,
    name: temp.name,
        email:temp.email,
    role: temp.role.name,
      created_at: temp.created_at
  }

  res.json({token, user:my_user123})
})

module.exports = {login}
