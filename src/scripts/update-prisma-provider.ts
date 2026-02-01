import fs from "fs";
import dotenv from "dotenv";
dotenv.config();

const provider = process.env.DB_PROVIDER || "postgresql";

const schema = fs.readFileSync("prisma/schema.prisma", "utf8");
const updated = schema.replace(/provider = ".*"/, `provider = "${provider}"`);

fs.writeFileSync("prisma/schema.prisma", updated);
console.log(`Prisma provider updated to: ${provider}`);