import bcrypt from "bcryptjs";
import * as DonorRepo from "../repositories/donor.repo";
import { CreateDonorDto } from "../dto/donor.dto";
import ApiResponse from "../utils/ApiResponse";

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

// NEW registerDonor for /api/auth/register/donor
export const registerDonor = async (data: any) => {
  try {
    const existingEmail = await DonorRepo.findByEmail(data.email);
    if (existingEmail)
      return ApiResponse.fail("Email already exists");

    const existingNationalId = await DonorRepo.findByNationalId(data.national_id);
    if (existingNationalId)
      return ApiResponse.fail("National ID already exists");

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const donor = await DonorRepo.createDonor({
      nationalId: data.national_id,
      name: data.name,
      email: data.email,
      password: hashedPassword,
      cityId: Number(data.city),
    });

    return ApiResponse.success("Donor registered successfully", {
      userId: donor.id,
      role: "donor",
    });
  } catch (error: any) {
    return ApiResponse.fail("Failed to register donor", error.message);
  }
};
