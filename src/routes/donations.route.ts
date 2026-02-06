import { Router } from "express";
import {
  createDonation,
  getAllDonations,
  getDonationById,
  getDonationsByDonor,
  updateDonation,
  updateDonationStatus,
  deleteDonation,
} from "../controllers/donation.controller";
import { validateRequest } from "../middlewares/validateRequest";
import {
  createDonationSchema,
  updateDonationSchema,
  updateDonationStatusSchema,
} from "../dto/donation.dto";

const router = Router();

router.post("/", validateRequest(createDonationSchema), createDonation);
router.get("/", getAllDonations);
router.get("/donor/:donorId", getDonationsByDonor);
router.get("/:id", getDonationById);
router.put("/:id", validateRequest(updateDonationSchema), updateDonation);
router.patch("/:id/status", validateRequest(updateDonationStatusSchema), updateDonationStatus);
router.delete("/:id", deleteDonation);

export default router;