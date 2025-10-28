import express from "express";
import { Message } from "../controllers/chatbot.message.js";

const router = express.Router();

router.post("/message", Message);

// router.post("/message", (req, res) => {
//   console.log("✅ Route connected and reached!");
//   res.json({ success: true, message: "Route working fine!" });
// });

export default router;
