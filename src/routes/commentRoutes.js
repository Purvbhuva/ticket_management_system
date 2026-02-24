const express = require("express")
const auth = require("../middleware/auth")
const { updateComment, deleteComment } = require("../controllers/commentController")

const router = express.Router()

router.use(auth)

router.patch("/:id",  updateComment)
router.delete("/:id", deleteComment)

module.exports = router
