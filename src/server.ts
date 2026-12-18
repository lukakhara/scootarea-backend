import "dotenv/config";
import express from "express";
import cors from "cors";
import { AppError } from "./errors/AppError";
import { ERROR_MESSAGES } from "./errors/errorMessages";
import { requestLogger } from "./middleware/requestLogger.middleware";
import { logger } from "../logger";
import scooterRoutes from "./routes/scooters.routes";
import accessoriesRoutes from "./routes/accessories.routes";
import partsRoutes from "./routes/sparePart.routes";
import blogRoutes from "./routes/blog.routes";
import authRoutes from "./routes/auth.routes";
import orderRoutes from "./routes/order.routes";
import addressRoutes from "./routes/address.routes";
import sessionsRoutes from "./routes/userSession.routes";
import { sessionMiddleware } from "./config/session";
import { globalLimiter } from "./middleware/rateLimit.middleware";
import { errorHandler } from "./middleware/errorHandler";
import metricsRoutes from "./routes/metrics.routes";
import { metricsMiddleware } from "./middleware/prometheus";

const app = express();

const allowedOrigins = [
  "http://localhost:3000",
  process.env.CLIENT_URL, 
].filter(Boolean) as string[];

app.set("trust proxy", 1); // first

app.use(metricsMiddleware);
app.use('/metrics', metricsRoutes);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      callback(new Error(`CORS blocked: ${origin}`));
    },
    credentials: true,
  }),
);
app.use(express.json());
app.use(requestLogger); // now runs before routes, so it actually logs requests
app.use(globalLimiter); // before routes, otherwise it never applies to them
app.use(sessionMiddleware);

app.use("/api/scooters", scooterRoutes);
app.use("/api/accessories", accessoriesRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/parts", partsRoutes);
app.use("/api/blog", blogRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/address", addressRoutes);
app.use("/api/sessions", sessionsRoutes);

// 404 handler — after all real routes
app.use((req, res, next) => {
  next(new AppError(ERROR_MESSAGES.ROUTE_NOT_FOUND, 404));
});

// Error-handling middleware — MUST be last, MUST have 4 params
app.use(errorHandler);



app.listen(5000, () => {
  logger.info(`Server running 🏃‍♀️‍➡️🏃‍♀️‍➡️`);
});
