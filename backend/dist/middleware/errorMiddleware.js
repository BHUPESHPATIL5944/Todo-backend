import { AppError } from "../utils/AppError.js";
export const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";
    res.status(statusCode).json({
        success: false,
        message,
    });
};
//# sourceMappingURL=errorMiddleware.js.map