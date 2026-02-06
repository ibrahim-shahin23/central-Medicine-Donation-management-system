import { prisma } from "../config/database";
import { CreateDonorDto, UpdateDonorDto } from "../dto/donor.dto";
import { Donor } from "@prisma/client";

export const createDonor = async (data: CreateDonorDto): Promise<Donor> => {
  try {
    return await prisma.donor.create({ data });
  } catch (error: any) {
    console.error("Error in createDonor repository:", error);
    throw new Error(`Failed to create donor: ${error.message}`);
  }
};

export const getAllDonors = async (): Promise<Donor[]> => {
  try {
    return await prisma.donor.findMany({
      include: { 
        city: {
          select: {
            id: true,
            name: true,
          }
        },
        donations: true,
      },
      orderBy: { createdAt: "desc" },
    });
  } catch (error: any) {
    console.error("Error in getAllDonors repository:", error);
    throw new Error(`Failed to fetch donors: ${error.message}`);
  }
};

export const getDonorById = async (id: number): Promise<Donor | null> => {
  try {
    return await prisma.donor.findUnique({
      where: { id },
      include: {
        city: {
          select: {
            id: true,
            name: true,
          }
        },
        donations: true,
      },
    });
  } catch (error: any) {
    console.error("Error in getDonorById repository:", error);
    throw new Error(`Failed to find donor: ${error.message}`);
  }
};

export const updateDonor = async (id: number, data: UpdateDonorDto): Promise<Donor> => {
  try {
    return await prisma.donor.update({
      where: { id },
      data,
      include: {
        city: {
          select: {
            id: true,
            name: true,
          }
        },
      },
    });
  } catch (error: any) {
    console.error("Error in updateDonor repository:", error);
    throw new Error(`Failed to update donor: ${error.message}`);
  }
};

export const deleteDonor = async (id: number): Promise<Donor> => {
  try {
    return await prisma.donor.delete({
      where: { id },
    });
  } catch (error: any) {
    console.error("Error in deleteDonor repository:", error);
    throw new Error(`Failed to delete donor: ${error.message}`);
  }
};

export const findByEmail = async (email: string): Promise<Donor | null> => {
  try {
    return await prisma.donor.findUnique({ where: { email } });
  } catch (error: any) {
    console.error("Error in findByEmail repository:", error);
    throw new Error(`Failed to find donor by email: ${error.message}`);
  }
};

export const findByNationalId = async (nationalId: string): Promise<Donor | null> => {
  try {
    return await prisma.donor.findUnique({ where: { nationalId } });
  } catch (error: any) {
    console.error("Error in findByNationalId repository:", error);
    throw new Error(`Failed to find donor by national ID: ${error.message}`);
  }
};