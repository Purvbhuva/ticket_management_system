const bcrypt= require("bcryptjs")
const Role = require("../models/Role")
const User= require("../models/User")
const asyncHandler = require("../middleware/asyncHandler")

const ROLES=["MANAGER", "SUPPORT", "USER"]

const createUser = asyncHandler(async(req, res) => {
const {name, email, password, role}=req.body

  if(!name || !email || !password || !role)
    return res.status(400).json({message: "name, email, password, and role are all required"})

  if(!ROLES.includes (role)){
      return res.status(400).json({message: `Role must be one of: ${ROLES.join(", ")}`})
  }

  const val = await User.findOne ({email})
  if(val) return res.status(400).json({message: "An account with that email already exists"})

  let roleTemp =await Role.findOne({name: role})
  if(!roleTemp){
    return res.status(400).json({message: "Role not found in database"})
  }

  const hashed= await bcrypt.hash(password, 10)

  let newU = await User.create({
    name,
      email,
    password:hashed,
      role: roleTemp._id
  })

  res.status(201).json({
    id:newU._id,
      name: newU.name,
    email:newU.email,
      role: roleTemp.name,
    created_at:newU.created_at
  })
})

const listUsers = asyncHandler(async(req, res) => {

  let all= await User.find().populate ("role")

  const temp = all.map((u) => ({
      id:u._id,
    name: u.name,
        email:u.email,
    role:u.role.name,
      created_at: u.created_at
  }))

  res.json (temp)
})

module.exports = {
  createUser,
  listUsers
}
