import prisma from "../config/prisma";
import { IDonor } from "../interfaces/donor.interface";

export const createDonor = async (data: IDonor) => {
  return prisma.donor.create({ data });
};

export const getDonors = async () => {
  return prisma.donor.findMany();
};