import "dotenv/config";
import express from "express";
import cors from "cors";
import donorRoutes from "./routes/donors.route";
import donationRoutes from "./routes/donations.route";
import cityRoutes from "./routes/city.routes";
// import requestRoutes from './routes/requests.route';

const app = express();

// CORS Configuration
const corsOptions = {
  origin: process.env.ALLOWED_ORIGINS?.split(",") || "*",
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

// Middlewares
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware (development only)
if (process.env.NODE_ENV === "development") {
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
  });
}

// Health check endpoint
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Central Medicine Donation Management System API",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

app.get("/health", (req, res) => {
  res.json({
    success: true,
    status: "healthy",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use("/api/donors", donorRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/cities", cityRoutes);
// app.use('/api/requests', requestRoutes);

// 404 Handler - must be after all routes
// app.use((req, res) => {
//   res.status(404).json({
//     success: false,
//     message: "Route not found",
//     path: req.path,
//   });
// });

// Global Error Handler - must be last
// app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
//   console.error("Error:", err);
  
//   const statusCode = err.statusCode || err.status || 500;
  
//   res.status(statusCode).json({
//     success: false,
//     message: err.message || "Internal server error",
//     ...(process.env.NODE_ENV === "development" && {
//       error: err.name,
//       stack: err.stack,
//     }),
//   });
// });

export default app;