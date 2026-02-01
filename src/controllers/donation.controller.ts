import { Request, Response } from "express";
import * as DonationService from "../services/donation.service";

export const createDonation = async (req: Request, res: Response) => {
  const result = await DonationService.createDonation(req.body);
  res.json(result);
};
