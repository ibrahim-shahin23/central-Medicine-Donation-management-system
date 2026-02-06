import {prisma} from "../config/database";
import { CreateHospitalDto } from "../dto/hospital.dto";

export const createHospital = async (data: CreateHospitalDto) => {
  return prisma.hospital.create({ data });
};

export const findByEmail = async (email: string) => {
  return prisma.hospital.findUnique({ where: { email } });
};

export const getAllHospitals = async () => {
  return prisma.hospital.findMany({
    include: { city: true },
    orderBy: { id: "desc" },
  });
};

export const getHospitalById = async (id: number) => {
  return prisma.hospital.findUnique({ where: { id }, include: { city: true } });
};

export const updateHospital = async (id: number, data: Partial<CreateHospitalDto>) => {
  return prisma.hospital.update({ where: { id }, data });
};
