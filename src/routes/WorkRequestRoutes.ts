import { Router } from "express";
import { createWorkRequest } from "../controllers/WorkRequestController";

const router = Router();

// Create work request
router.post("/", createWorkRequest);

export default router;  