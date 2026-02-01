import { Request, Response } from "express";
import * as DonorService from "../services/donor.service";
import ApiResponse from "../utils/ApiResponse";

export const createDonor = async (req: Request, res: Response) => {
  const result = await DonorService.createDonor(req.body);

  if (result.success) {
    return res.status(201).json(ApiResponse.success("Donor created successfully", result.data));
  }

  return res.status(400).json(ApiResponse.fail(result.message || "Operation failed", result.error));
};

export const getAllDonors = async (_req: Request, res: Response) => {
  const result = await DonorService.getAllDonors();

  if (result.success) {
    return res.status(200).json(ApiResponse.success("Fetched donors successfully", result.data));
  }

  return res.status(500).json(ApiResponse.fail(result.message || "Operation failed", result.error));
};
