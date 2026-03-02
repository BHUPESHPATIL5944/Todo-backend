import { z } from "zod";
export const registerSchema = z.object({
    name: z.string().min(2, "name at least contain 3 charcter"),
    email: z.string().email("Invalid email format"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});
export const loginSchema = z.object({
    email: z.string().email("Invalid email format"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});
//# sourceMappingURL=authValidator.js.map