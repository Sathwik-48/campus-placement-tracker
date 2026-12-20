import express from "express";
import {
  registerStudent,
  loginStudent
} from "../controllers/authController.js";

const router = express.Router();

// Student registration
router.post("/register", registerStudent);

// Student login
router.post("/login", loginStudent);

export default router;