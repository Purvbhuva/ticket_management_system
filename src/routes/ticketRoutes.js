const express = require("express")
const auth = require("../middleware/auth")
const allowRoles = require("../middleware/rbac")
const { createTicket, getTickets, assignTicket, updateStatus, deleteTicket } = require("../controllers/ticketController")
const { addComment, listComments } = require("../controllers/commentController")

const router = express.Router()

router.use(auth)

router.post("/",allowRoles("USER", "MANAGER"),createTicket)
router.get("/",allowRoles("USER", "SUPPORT", "MANAGER"), getTickets)
router.patch("/:id/assign", allowRoles("SUPPORT", "MANAGER"),assignTicket)
router.patch("/:id/status", allowRoles("SUPPORT", "MANAGER"), updateStatus)
router.delete("/:id",allowRoles("MANAGER"),deleteTicket)

router.post("/:id/comments", addComment)
router.get("/:id/comments",  listComments)

module.exports = router
