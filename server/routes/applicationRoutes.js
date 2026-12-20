
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {
  createApplication,
  getApplications,
  updateApplication,
  deleteApplication
} from "../controllers/applicationController.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", createApplication);
router.get("/", getApplications);
router.put("/:id", updateApplication);
router.delete("/:id", deleteApplication);

export default router;
