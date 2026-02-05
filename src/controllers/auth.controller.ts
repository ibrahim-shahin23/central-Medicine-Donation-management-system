import { Request, Response } from "express";
import * as DonorService from "../services/donor.service";
import * as HospitalService from "../services/hospital.service";
import * as AuthService from "../services/auth.service";
import ApiResponse from "../utils/ApiResponse";

export const registerDonor = async (req: Request, res: Response) => {
  const result = await DonorService.registerDonor(req.body);
  return res.status(result.success ? 201 : 400).json(result);
};

export const registerHospital = async (req: Request, res: Response) => {
  const result = await HospitalService.registerHospital(req.body);
  return res.status(result.success ? 201 : 400).json(result);
};

export const login = async (req: Request, res: Response) => {
  const result = await AuthService.login(req.body);
  return res.status(result.success ? 200 : 401).json(result);
};

export const refreshToken = async (req: Request, res: Response) => {
  const result = await AuthService.refreshToken(req.body.refreshToken);
  return res.status(result.success ? 200 : 401).json(result);
};

export const logout = async (_req: Request, res: Response) => {
  return res.json(ApiResponse.success("Logged out successfully"));
};
