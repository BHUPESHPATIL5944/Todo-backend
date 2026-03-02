import express from "express";
import { registerUser, loginUser,getMe } from "../controller/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validateMiddleware.js";
import { registerSchema,loginSchema } from "../validators/authValidator.js";
import { AppError } from "../utils/AppError.js";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/register",validate(registerSchema), registerUser);
router.post("/login",validate(loginSchema) ,loginUser);
router.get("/me",protect,getMe)
router.post("/refresh", async (req, res) => {
  const token = req.cookies.refreshToken;

  if (!token) throw new AppError("No refresh token", 401);

  const decoded: any = jwt.verify(
    token,
    process.env.JWT_REFRESH_SECRET as string
  );

  const newAccessToken = jwt.sign(
    { id: decoded.id },
    process.env.JWT_SECRET as string,
    { expiresIn: "15m" }
  );

  res.json({ accessToken: newAccessToken });
});

export default router;