import { z } from "zod";

// Used for /api/auth/register/hospital
export const createHospitalSchema = z.object({
  name: z.string().min(2, { message: "Hospital name is required" }),
  cityId: z.coerce.number().min(1, { message: "City is required" }),
  email: z.string().email({ message: "Invalid email format" }),
  phone: z.string().min(6, { message: "Phone number is required" }),
  password: z.string().min(8, { message: "Password must be at least 8 characters" }),
});

export const updateHospitalSchema = createHospitalSchema.partial();

export type CreateHospitalDto = z.infer<typeof createHospitalSchema>;
export type UpdateHospitalDto = z.infer<typeof updateHospitalSchema>;
