import express from "express";
import * as authController from "./auth.controller.js";
import passport from "../../config/passport.js";

console.log("AUTH CONTROLLER:", authController);
const router = express.Router();

router.post("/signup", authController.signup);
router.post("/verify", authController.verifyOtp);
router.post("/login", authController.login);
console.log(authController);
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));
router.get("/google/callback", passport.authenticate("google", { session: false }), (req, res) => {
  res.json({ message: "Google authentication successful", user: req.user });
});
export default router;
