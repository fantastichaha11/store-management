import { Router } from "express";
import { terminateContract } from "../controllers/ContractController";

const router = Router();

// Terminate contract
router.patch("/:id/terminate", terminateContract);

export default router;