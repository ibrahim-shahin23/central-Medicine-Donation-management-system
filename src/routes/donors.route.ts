import { Router } from "express";
import { createDonor, getAllDonors } from "../controllers/donor.controller";
import { validateRequest } from "../middlewares/validateRequest";
import { createDonorSchema } from "../dto/donor.dto";

const router = Router();

router.post("/", validateRequest(createDonorSchema), createDonor);
router.get("/", getAllDonors);

export default router;