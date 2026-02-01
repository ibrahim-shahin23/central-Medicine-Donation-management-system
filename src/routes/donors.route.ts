import { Router } from "express";
import * as DonorController from "../controllers/donor.controller";

const router = Router();
router.post("/", DonorController.createDonor);
router.get("/", DonorController.getDonors);
export default router;
