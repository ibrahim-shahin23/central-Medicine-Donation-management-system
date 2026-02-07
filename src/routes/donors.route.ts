import { Router } from "express";
import {
  createDonor,
  getAllDonors,
  getDonorById,
  updateDonor,
  deleteDonor,
} from "../controllers/donor.controller";
import { validateRequest } from "../middlewares/validateRequest";
import { validateDonorDB } from "../middlewares/validateDonorDB";
import { createDonorSchema, updateDonorSchema } from "../dto/donor.dto";

const router = Router();

router.post("/",  validateRequest(createDonorSchema), validateDonorDB, createDonor);
router.get("/", getAllDonors);
router.get("/:id", getDonorById);
router.put("/:id", validateRequest(updateDonorSchema), updateDonor);
router.delete("/:id", deleteDonor);

export default router;