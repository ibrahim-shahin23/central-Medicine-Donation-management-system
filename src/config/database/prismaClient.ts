import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

// Create MySQL adapter
// import { PrismaMySQL } from "@prisma/adapter-mysql";
// const adapter = new PrismaMySQL(process.env.DATABASE_URL!);

// Create MySQL/MariaDB adapter
const adapter = new PrismaMariaDb(process.env.DATABASE_URL!);

// Initialize Prisma Client with adapter
const prisma = new PrismaClient({
  adapter,
  log: process.env.NODE_ENV === "development" 
    ? ["query", "info", "warn", "error"] 
    : ["error"],
});

// Graceful shutdown handler
process.on("beforeExit", async () => {
  await prisma.$disconnect();
});

export default prisma;