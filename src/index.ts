import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import { DatabaseService } from "./config/database";

const port = process.env.PORT || 3000;

async function startServer() {
  try {
    console.log(`Connecting to ${process.env.DB_PROVIDER?.toUpperCase()}...`);
    await DatabaseService.connect();

    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Failed to start server due to database connection error");
    process.exit(1);
  }
}

startServer();

// Graceful shutdown (e.g. Docker stop)
process.on("SIGINT", async () => {
  await DatabaseService.disconnect();
  process.exit(0);
});
