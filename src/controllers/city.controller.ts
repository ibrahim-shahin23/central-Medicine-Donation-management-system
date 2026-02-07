import { Request, Response } from "express";
import * as CityService from "../services/city.service";
import ApiResponse from "../utils/ApiResponse";

export const getAllCities = async (_req: Request, res: Response) => {
  const result = await CityService.getAllCities();

  if (result.success) {
    return res
      .status(200)
      .json(ApiResponse.success("Fetched all cities successfully", result.data));
  }

  return res
    .status(500)
    .json(ApiResponse.fail(result.message || "Operation failed", result.error));
};

export const getCityById = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string, 10);

  if (isNaN(id)) {
    return res.status(400).json(ApiResponse.fail("Invalid city ID"));
  }

  const result = await CityService.getCityById(id);

  if (result.success) {
    return res
      .status(200)
      .json(ApiResponse.success("Fetched city successfully", result.data));
  }

  return res
    .status(404)
    .json(ApiResponse.fail(result.message || "City not found", result.error));
};