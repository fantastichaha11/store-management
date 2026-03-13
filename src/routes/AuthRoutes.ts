import { Router } from "express";
import { register } from "../controllers/AuthController";

const router = Router();

// Register
router.post("/register", register);

export default router;