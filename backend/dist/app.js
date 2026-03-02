import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import todoRoutes from "./routes/todoRoutes.js";
import { errorHandler } from "./middleware/errorMiddleware.js";
import { AppError } from "./utils/AppError.js";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger.js";
const app = express();
app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use(helmet());
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
});
app.use(limiter);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/auth", authRoutes);
app.use("/api/todos", todoRoutes);
// 404 handler (no path!)
app.use((req, res, next) => {
    next(new AppError("Route not found", 404));
});
// Error handler (MUST be last)
app.use(errorHandler);
app.get("/", (req, res) => {
    res.send("Api is running..");
});
export default app;
//# sourceMappingURL=app.js.map