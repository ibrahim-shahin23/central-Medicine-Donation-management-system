import * as DonorRepo from "../repositories/donor.repo";
import { IDonor } from "../interfaces/donor.interface";

export const createDonor = async (data: IDonor) => {
  return DonorRepo.createDonor(data);
};

export const getAllDonors = async () => {
  return DonorRepo.getDonors();
};
