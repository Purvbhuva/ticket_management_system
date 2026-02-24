const app=require("./app")
const env = require("./config/env")
const connectDb=require("./config/db")
const Role = require("./models/Role")

const ensureRoles=async() => {
const roles=["MANAGER", "SUPPORT", "USER"]
  const existing= await Role.find({name: {$in: roles}}).lean()
  const existingNames=new Set(existing.map((r) => r.name))
  const missing = roles.filter((r) => !existingNames.has(r))
  if(missing.length===0) return
    await Role.insertMany(missing.map((name) => ({name})))
  console.log (`Seeded missing roles: ${missing.join(", ")}`)
}

const start=async() => {
  await connectDb()
  await ensureRoles()

    app.listen(env.port,() => {
      console.log(`Server running on port ${env.port}`)
  })
}

start().catch((err) => {
  console.error ("Failed to start server:", err.message)
    process.exit(1)
})
