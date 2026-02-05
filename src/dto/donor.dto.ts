import { z } from "zod";

// ✅ Used for /api/donors (CRUD) and donor registration in /api/auth/register/donor
export const createDonorSchema = z.object({
  nationalId: z.string().min(5, { message: "National ID must be at least 5 characters" }),
  name: z.string().min(2, { message: "Name is too short" }),
  email: z.string().email({ message: "Invalid email format" }),
  cityId: z.coerce.number().min(1, { message: "City ID is required" }),
  password: z.string().min(8, { message: "Password must be at least 8 characters" }),
});

export const updateDonorSchema = createDonorSchema.partial();

export type CreateDonorDto = z.infer<typeof createDonorSchema>;
export type UpdateDonorDto = z.infer<typeof updateDonorSchema>;
