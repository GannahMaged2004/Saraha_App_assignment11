import Message from "./message.model.js"
import User from "../user/user.model.js"
import { encryptMessage, decryptMessage } from "../../services/encryption.service.js"

export const sendMessage = async (req) => {
  const { message, receiverId } = req.body

  const user = await User.findById(receiverId)
  if (!user) throw new Error("User not found")

  const encrypted = encryptMessage(message, user.publicKey)

  const newMessage = await Message.create({
    message: encrypted,
    receiverId,
  })

  return { message: "Message sent" }
}

export const getMessages = async (userId) => {
  const user = await User.findById(userId)
  if (!user) throw new Error("User not found")

  const messages = await Message.find({ receiverId: userId })

  return messages.map((msg) => ({
    ...msg._doc,
    message: decryptMessage(msg.message, user.privateKey),
  }))
}