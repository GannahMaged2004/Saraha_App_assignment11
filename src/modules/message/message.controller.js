import * as messageService from "./message.service.js"

export const sendMessage = async (req, res, next) => {
  try {
    const result = await messageService.sendMessage(req)
    res.status(201).json(result)
  } catch (err) {
    next(err)
  }
}

export const getMessages = async (req, res, next) => {
  try {
    const result = await messageService.getMessages(req.params.userId)
    res.json(result)
  } catch (err) {
    next(err)
  }
}