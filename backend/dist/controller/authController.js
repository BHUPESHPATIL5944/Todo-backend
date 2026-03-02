import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { AppError } from "../utils/AppError.js";
import { access } from "node:fs";
export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        // Check if user exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "User already exists" });
        }
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        });
        res.status(201).json({
            message: "User registered successfully",
            user,
        });
    }
    catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            throw new AppError("Inavlid credentials", 400);
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" });
        }
        const accessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "15m" });
        const refershToken = jwt.sign({ id: user._id }, process.env.JWT_REFERSH_SERCRET, { expiresIn: "7d" });
        res.cookie("refershToken", refershToken, {
            httpOnly: true,
            secure: false,
        });
        res.json({ accessToken });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server Error" });
    }
};
export const getMe = async (req, res) => {
    res.json(req.user);
};
//# sourceMappingURL=authController.js.map