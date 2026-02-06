import bcrypt from "bcryptjs";
import * as DonorRepo from "../repositories/donor.repo";
import { CreateDonorDto, UpdateDonorDto } from "../dto/donor.dto";
import ApiResponse from "../utils/ApiResponse";

export const createDonor = async (data: CreateDonorDto) => {
  try {
    // Hash password before creating
    const hashedPassword = await bcrypt.hash(data.password, 10);
    
    const donor = await DonorRepo.createDonor({
      ...data,
      password: hashedPassword,
    });

    // Remove password from response
    const { password, ...donorWithoutPassword } = donor;

    return { success: true, data: donorWithoutPassword };
  } catch (error: any) {
    console.error("Error in createDonor service:", error);
    return { 
      success: false, 
      message: "Database error while creating donor", 
      error: error.message 
    };
  }
};

export const getAllDonors = async () => {
  try {
    const donors = await DonorRepo.getAllDonors();
    
    // Remove passwords from all donors
    const donorsWithoutPasswords = donors.map(({ password, ...donor }) => donor);

    return { success: true, data: donorsWithoutPasswords };
  } catch (error: any) {
    console.error("Error in getAllDonors service:", error);
    return { 
      success: false, 
      message: "Error while fetching donors", 
      error: error.message 
    };
  }
};

export const getDonorById = async (id: number) => {
  try {
    const donor = await DonorRepo.getDonorById(id);

    if (!donor) {
      return {
        success: false,
        message: "Donor not found",
      };
    }

    // Remove password from response
    const { password, ...donorWithoutPassword } = donor;

    return { success: true, data: donorWithoutPassword };
  } catch (error: any) {
    console.error("Error in getDonorById service:", error);
    return {
      success: false,
      message: "Error while fetching donor",
      error: error.message,
    };
  }
};

export const updateDonor = async (id: number, data: UpdateDonorDto) => {
  try {
    const existingDonor = await DonorRepo.getDonorById(id);

    if (!existingDonor) {
      return {
        success: false,
        message: "Donor not found",
      };
    }

    // Hash password if it's being updated
    const updateData = { ...data };
    if (data.password) {
      updateData.password = await bcrypt.hash(data.password, 10);
    }

    const donor = await DonorRepo.updateDonor(id, updateData);

    // Remove password from response
    const { password, ...donorWithoutPassword } = donor;

    return { success: true, data: donorWithoutPassword };
  } catch (error: any) {
    console.error("Error in updateDonor service:", error);
    return {
      success: false,
      message: "Error while updating donor",
      error: error.message,
    };
  }
};

export const deleteDonor = async (id: number) => {
  try {
    const existingDonor = await DonorRepo.getDonorById(id);

    if (!existingDonor) {
      return {
        success: false,
        message: "Donor not found",
      };
    }

    const donor = await DonorRepo.deleteDonor(id);

    // Remove password from response
    const { password, ...donorWithoutPassword } = donor;

    return { success: true, data: donorWithoutPassword };
  } catch (error: any) {
    console.error("Error in deleteDonor service:", error);
    return {
      success: false,
      message: "Error while deleting donor",
      error: error.message,
    };
  }
};

// For authentication/registration (separate from CRUD)
export const registerDonor = async (data: any) => {
  try {
    const existingEmail = await DonorRepo.findByEmail(data.email);
    if (existingEmail) {
      return { success: false, message: "Email already exists" };
    }

    const existingNationalId = await DonorRepo.findByNationalId(data.national_id);
    if (existingNationalId) {
      return { success: false, message: "National ID already exists" };
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const donor = await DonorRepo.createDonor({
      nationalId: data.national_id,
      name: data.name,
      email: data.email,
      password: hashedPassword,
      cityId: Number(data.city),
    });

    return {
      success: true,
      message: "Donor registered successfully",
      data: {
        userId: donor.id,
        role: "donor",
      },
    };
  } catch (error: any) {
    console.error("Error in registerDonor service:", error);
    return {
      success: false,
      message: "Failed to register donor",
      error: error.message,
    };
  }
};