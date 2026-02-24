const allowRoles=(...roles) => (req, res, next) => {
const r=req.user&&req.user.role&&req.user.role.name

  if(!r||!roles.includes (r)){
      return res.status(403).json({message: "You do not have permission to perform this action"})
  }

    next()
}

module.exports=allowRoles
