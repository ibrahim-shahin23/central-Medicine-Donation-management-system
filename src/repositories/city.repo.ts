import { prisma } from "../config/database";
import { City } from "@prisma/client";

export const getAllCities = async (): Promise<City[]> => {
  try {
    return await prisma.city.findMany({
      orderBy: { name: "asc" },
    });
  } catch (error: any) {
    console.error("Error in getAllCities repository:", error);
    throw new Error(`Failed to fetch cities: ${error.message}`);
  }
};

export const getCityById = async (id: number): Promise<City | null> => {
  try {
    return await prisma.city.findUnique({
      where: { id },
      include: {
        donors: true,
        hospitals: true,
        donations: true,
        stockItems: true,
      },
    });
  } catch (error: any) {
    console.error("Error in getCityById repository:", error);
    throw new Error(`Failed to find city: ${error.message}`);
  }
};