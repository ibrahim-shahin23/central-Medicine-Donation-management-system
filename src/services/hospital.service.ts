import bcrypt from "bcryptjs";
import * as HospitalRepo from "../repositories/hospital.repo";
import ApiResponse from "../utils/ApiResponse";

export const registerHospital = async (data: any) => {
  try {
    const existingEmail = await HospitalRepo.findByEmail(data.contact_email);
    if (existingEmail)
      return ApiResponse.fail("Email already exists");

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const hospital = await HospitalRepo.createHospital({
      name: data.name,
      cityId: Number(data.city),
      email: data.contact_email,
      password: hashedPassword,
      phone: data.phone,
    });

    return ApiResponse.success("Hospital registered successfully", {
      hospitalId: hospital.id,
      role: "hospital",
    });
  } catch (error: any) {
    return ApiResponse.fail("Failed to register hospital", error.message);
  }
};
