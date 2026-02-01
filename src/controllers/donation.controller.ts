import { Request, Response } from "express";
import * as DonationService from "../services/donation.service";
import ApiResponse from "../utils/ApiResponse";

export const createDonation = async (req: Request, res: Response) => {
  const result = await DonationService.createDonation(req.body);

  if (result.success) {
    return res.status(201).json(ApiResponse.success("Donation created successfully", result.data));
  }

  return res.status(400).json(ApiResponse.fail(result.message || "Operation failed", result.errors || result.error));
};
