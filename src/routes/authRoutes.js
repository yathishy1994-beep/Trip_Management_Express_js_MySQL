import express from "express";
import * as authController from "../controllers/authController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/refresh", authController.refresh);
router.post("/logout", verifyToken, authController.logout);
router.get("/getusers", authController.getalluser);
// Example protected route
router.get("/profile", verifyToken, (req, res) => {
  res.json({ message: `Welcome user ${req.user.email}` });
});

export default router;
