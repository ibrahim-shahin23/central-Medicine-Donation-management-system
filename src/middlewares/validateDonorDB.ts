import { Request, Response, NextFunction } from "express";
import { prisma } from "../config/database";
import ApiResponse from "../utils/ApiResponse";

export const validateDonorDB = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { cityId, nationalId } = req.body;

    // Check if city exists
    const city = await prisma.city.findUnique({
      where: { id: Number(cityId) },
    });

    if (!city) {
      return res
        .status(400)
        .json(
          ApiResponse.fail("City not found", [
            { field: "cityId", message: "Invalid city ID" },
          ])
        );
    }

    // Check if national ID already exists
    const existingDonor = await prisma.donor.findUnique({
      where: { nationalId },
    });

    if (existingDonor) {
      return res
        .status(400)
        .json(
          ApiResponse.fail("National ID already exists", [
            { field: "nationalId", message: "This national ID is already registered" },
          ])
        );
    }

    next(); // All checks passed
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json(ApiResponse.fail("Database validation failed", [
        { field: "database", message: String(error) }
    ]));
  }
};