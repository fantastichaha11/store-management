import { Router } from "express";
import { create } from "../controllers/StoreController";

const router = Router();

// Register
router.post("/create", create);

export default router;