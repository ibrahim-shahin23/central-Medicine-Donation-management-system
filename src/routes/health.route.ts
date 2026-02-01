import { Router } from "express";
import { DatabaseService } from "../config/database";
import ApiResponse from "../utils/ApiResponse";

const router = Router();

router.get("/health", async (_req, res) => {
  const dbStatus = await DatabaseService.healthCheck();
  if (dbStatus.success) {
    return res.status(200).json(ApiResponse.success("Server is healthy", dbStatus));
  }
  return res.status(500).json(ApiResponse.fail("Database not reachable", dbStatus.error));
});

export default router;