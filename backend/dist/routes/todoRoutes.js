import express from "express";
import { createTodo, getTodos, updateTodo, deleteTodo } from "../controller/todoController.js";
import { protect } from "../middleware/authMiddleware.js";
const router = express.Router();
router.post("/", protect, createTodo);
router.get("/", protect, getTodos);
router.put("/", protect, updateTodo);
router.delete("/", protect, deleteTodo);
export default router;
//# sourceMappingURL=todoRoutes.js.map