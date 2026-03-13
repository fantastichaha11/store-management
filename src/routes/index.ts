import { Router } from "express";
import authRoutes from "./AuthRoutes";
import contractRoutes from "./ContractRoutes";
import workRequestRoutes from "./WorkRequestRoutes";
import storeRoutes from "./StoreRoutes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/contracts", contractRoutes);
router.use("/work-requests", workRequestRoutes);
router.use("/stores", storeRoutes)

export default router;