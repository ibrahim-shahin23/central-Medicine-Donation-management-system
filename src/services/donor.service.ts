import * as DonorRepo from "../repositories/donor.repo";
import { CreateDonorDto } from "../dto/donor.dto";

export const createDonor = async (data: CreateDonorDto) => {
  try {
    const donor = await DonorRepo.createDonor(data);
    return { success: true, data: donor };
  } catch (error: any) {
    return { success: false, message: "Database error while creating donor", error: error.message };
  }
};

export const getAllDonors = async () => {
  try {
    const donors = await DonorRepo.getAllDonors();
    return { success: true, data: donors };
  } catch (error: any) {
    return { success: false, message: "Error while fetching donors", error: error.message };
  }
};
