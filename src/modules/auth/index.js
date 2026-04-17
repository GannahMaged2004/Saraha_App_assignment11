import express from "express";
import * as authController from "./auth.controller.js";
console.log("AUTH CONTROLLER:", authController);
const router = express.Router();

router.post("/signup", authController.signup);
router.post("/verify", authController.verifyOtp);
router.post("/login", authController.login);
console.log(authController);
export default router;
