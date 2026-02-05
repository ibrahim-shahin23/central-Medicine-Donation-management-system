import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import ApiResponse from "../utils/ApiResponse";
import * as DonorRepo from "../repositories/donor.repo";
import * as HospitalRepo from "../repositories/hospital.repo";

const JWT_SECRET = process.env.JWT_SECRET || "supersecret";
const REFRESH_SECRET = process.env.REFRESH_SECRET || "refreshsecret";

const generateTokens = (payload: any) => {
  const accessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: "1h" });
  const refreshToken = jwt.sign(payload, REFRESH_SECRET, { expiresIn: "7d" });
  return { accessToken, refreshToken };
};

export const login = async ({ email, password }: any) => {
  try {
    const donor = await DonorRepo.findByEmail(email);
    const hospital = await HospitalRepo.findByEmail(email);
    const user = donor || hospital;

    if (!user || !user.password) return ApiResponse.fail("User not found");

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return ApiResponse.fail("Invalid credentials");

    const role = donor ? "donor" : "hospital";
    const { accessToken, refreshToken } = generateTokens({ id: user.id, role });

    return ApiResponse.success("Login successful", {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        role,
        name: user.name,
        city: user.cityId,
      },
    });
  } catch (error: any) {
    return ApiResponse.fail("Login failed", error.message);
  }
};

export const refreshToken = async (token: string) => {
  try {
    const decoded = jwt.verify(token, REFRESH_SECRET) as any;
    const { accessToken, refreshToken } = generateTokens({
      id: decoded.id,
      role: decoded.role,
    });
    return ApiResponse.success("Token refreshed", { accessToken, refreshToken });
  } catch (error: any) {
    return ApiResponse.fail("Invalid or expired refresh token", error.message);
  }
};
