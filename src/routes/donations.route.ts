import { Router } from "express";
import { createDonation } from "../controllers/donation.controller";
import { validateRequest } from "../middlewares/validateRequest";
import { createDonationSchema } from "../dto/donation.dto";

const router = Router();

router.post("/", validateRequest(createDonationSchema), createDonation);

export default router;