import prisma from "../config/prisma";
import { CreateDonorDto } from "../dto/donor.dto";

export const createDonor = async (data: CreateDonorDto) => {
  return prisma.donor.create({ data });
};

export const getAllDonors = async () => {
  return prisma.donor.findMany();
};