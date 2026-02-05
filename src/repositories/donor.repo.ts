import prisma from "../config/prisma";
import { CreateDonorDto } from "../dto/donor.dto";

export const createDonor = async (data: CreateDonorDto) => {
  return prisma.donor.create({ data });
};

export const getAllDonors = async () => {
  return prisma.donor.findMany({
    include: { city: true },
    orderBy: { createdAt: "desc" },
  });
};

export const findByEmail = async (email: string) => {
  return prisma.donor.findUnique({ where: { email } });
};

export const findByNationalId = async (nationalId: string) => {
  return prisma.donor.findUnique({ where: { nationalId } });
};

export const getDonorById = async (id: number) => {
  return prisma.donor.findUnique({ where: { id }, include: { city: true } });
};

export const updateDonor = async (id: number, data: Partial<CreateDonorDto>) => {
  return prisma.donor.update({ where: { id }, data });
};
