const Ticket= require("../models/Ticket")
const TicketComment = require("../models/TicketComment")
const asyncHandler= require("../middleware/asyncHandler")

const checkAccess=(ticket, user) => {
const role=user.role.name

  if(role==="MANAGER") return true

  if(role ==="SUPPORT"){
      return ticket.assigned_to && ticket.assigned_to.toString()===user._id.toString()
  }

  return ticket.created_by.toString()===user._id.toString()
}

const addComment = asyncHandler(async(req, res) => {
  const {comment}=req.body

  if(!comment || !comment.trim()) return res.status(400).json({message:"Comment text is required"})

  const ticket= await Ticket.findById (req.params.id)
  if(!ticket){
      return res.status(404).json({message: "Ticket not found"})
  }

  if(!checkAccess (ticket, req.user)) return res.status(403).json({message:"You do not have access to this ticket"})

  let newC= await TicketComment.create({
    ticket_id:ticket._id,
      user_id: req.user._id,
    comment:comment.trim()
  })

  res.status(201).json (newC)
})

const listComments = asyncHandler(async(req, res) => {
  const ticket =await Ticket.findById(req.params.id)
  if(!ticket) return res.status(404).json({message:"Ticket not found"})

  if(!checkAccess(ticket, req.user)){
      return res.status(403).json({message: "You do not have access to this ticket"})
  }

  const data= await TicketComment.find({ticket_id:ticket._id})
    .populate ("user_id", "name email")
    .sort({created_at:1})

  res.json (data)
})

const updateComment = asyncHandler(async(req, res) => {
  const {comment}=req.body

  if(!comment||!comment.trim()) return res.status(400).json({message:"Comment text is required"})

  let temp= await TicketComment.findById(req.params.id)
  if(!temp) return res.status(404).json({message:"Comment not found"})

  const isMgr=req.user.role.name==="MANAGER"
  const isOwner = temp.user_id.toString()===req.user._id.toString()

  if(!isMgr && !isOwner){
      return res.status(403).json({message: "You can only edit your own comments"})
  }

  temp.comment=comment.trim()
  await temp.save()

  res.json (temp)
})

const deleteComment = asyncHandler(async(req, res) => {
  let temp =await TicketComment.findById(req.params.id)
  if(!temp) return res.status(404).json({message:"Comment not found"})

  const isMgr=req.user.role.name==="MANAGER"
  const isOwner=temp.user_id.toString()===req.user._id.toString()

  if(!isMgr && !isOwner) return res.status(403).json({message:"You can only delete your own comments"})

  await temp.deleteOne()
  res.status(204).send()
})

module.exports = {
  addComment,
  listComments,
  updateComment,
  deleteComment
}
