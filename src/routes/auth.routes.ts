import express from "express";
import * as AuthController from "../controllers/auth.controller";
import { validateRequest } from "../middlewares/validateRequest";
import {
  donorRegisterSchema,
  hospitalRegisterSchema,
  loginSchema,
  refreshTokenSchema,
} from "../dto/auth.dto";

const router = express.Router();

router.post("/register/donor", validateRequest(donorRegisterSchema), AuthController.registerDonor);
router.post("/register/hospital", validateRequest(hospitalRegisterSchema), AuthController.registerHospital);
router.post("/login", validateRequest(loginSchema), AuthController.login);
router.post("/refresh", validateRequest(refreshTokenSchema), AuthController.refreshToken);
router.post("/logout", AuthController.logout);

export default router;
