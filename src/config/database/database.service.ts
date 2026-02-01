import prisma from "./prismaClient";

class DatabaseService {
  private isConnected = false;

  async connect() {
    try {
      await prisma.$connect();
      this.isConnected = true;
      console.log("Database connected successfully");
    } catch (error) {
      console.error("Database connection failed:", error);
      this.isConnected = false;
      throw error;
    }
  }

  async disconnect() {
    try {
      await prisma.$disconnect();
      this.isConnected = false;
      console.log("Database connection closed");
    } catch (error) {
      console.error("Failed to disconnect from database:", error);
    }
  }

  async healthCheck() {
    try {
      await prisma.$queryRaw`SELECT 1`;
      return { success: true, message: "Database connection is healthy" };
    } catch (error: any) {
      return { success: false, message: "Database connection failed", error: error.message };
    }
  }

  getStatus() {
    return this.isConnected ? "connected" : "disconnected";
  }
}

export default new DatabaseService();
