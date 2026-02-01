import { Request, Response } from "express";
import * as DonorService from "../services/donor.service";

export const createDonor = async (req: Request, res: Response) => {
  const donor = await DonorService.createDonor(req.body);
  res.json(donor);
};

export const getDonors = async (_req: Request, res: Response) => {
  const donors = await DonorService.getAllDonors();
  res.json(donors);
};
