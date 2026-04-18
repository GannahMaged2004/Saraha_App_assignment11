import { Router } from "express";
import { uploadImage } from "./user.controller.js";
import {upload} from "../../services/image.sevice.js";

const router = Router();

router.get("/", (req, res) => {
  res.json({ message: "User route working" });
});
router.post("/upload", upload.single("image"), uploadImage);

export default router;
