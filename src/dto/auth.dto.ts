import { z } from "zod";
// Donor Registration DTO

export const donorRegisterSchema = z.object({
  nationalId: z.string().min(5, "National ID must be at least 5 chars"),
  name: z.string().min(2, "Name is too short"),
  cityId: z.coerce.number().min(1, "City is required"),
  email: z.string().email("Invalid email format"),
  password: z.string().min(8, "Password must be at least 8 chars"),
});

// Hospital Registration DTO
export const hospitalRegisterSchema = z.object({
  name: z.string().min(2, "Hospital name is required"),
  cityId: z.coerce.number().min(1, "City is required"),
  email: z.string().email("Invalid email format"),
  phone: z.string().min(6, "Phone number is required"),
  password: z.string().min(8, "Password must be at least 8 chars"),
});
// Login DTO

export const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password is required"),
});

// Refresh Token DTO
export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(10, "Invalid refresh token"),
});

// Export types
export type DonorRegisterDto = z.infer<typeof donorRegisterSchema>;
export type HospitalRegisterDto = z.infer<typeof hospitalRegisterSchema>;
export type LoginDto = z.infer<typeof loginSchema>;
export type RefreshTokenDto = z.infer<typeof refreshTokenSchema>;
