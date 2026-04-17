import { Router } from "express"
import * as messageController from "./message.controller.js"

const router = Router()

router.post("/", messageController.sendMessage)
router.get("/:userId", messageController.getMessages)

export default router