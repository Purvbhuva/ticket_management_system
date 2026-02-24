const express = require("express")
const auth = require("../middleware/auth")
const allowRoles = require("../middleware/rbac")
const { createUser, listUsers } = require("../controllers/userController")

const router = express.Router()

router.use(auth)
router.use(allowRoles("MANAGER"))

router.post("/", createUser)
router.get("/",  listUsers)

module.exports = router
