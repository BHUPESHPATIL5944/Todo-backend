import { ObjectId } from "mongodb";
import Todo from "../models/Todo.js";
import { skip } from "node:test";
import { json } from "zod";
// ➕ Create Todo
export const createTodo = async (req, res) => {
    try {
        const { title, description, dueDate, priority } = req.body;
        const todo = await Todo.create({
            title,
            description,
            dueDate,
            priority,
            user: req.user._id,
        });
        res.status(201).json(todo);
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server Error" });
    }
};
// 📋 Get All Todos (Only Logged User)
export const getTodos = async (req, res) => {
    try {
        const page = Number(req.query.page) || 1; // current page defaul is 1
        const limit = Number(req.query.limit) || 5; // only 5 todos is show
        const skip = (page - 1) * limit;
        const search = req.query.search;
        const complete = req.query.complete;
        const sort = req.query.sort || "-createdAt";
        let query = {
            user: req.user._id,
            isDeleted: false,
        };
        // search by title
        if (search) {
            query.title = { $regex: search, $options: "i" };
        }
        // filter by complete
        if (complete !== undefined) {
            query.complete = complete == "true";
        }
        const todos = await Todo.find(query)
            .sort(sort)
            .skip(skip)
            .limit(limit);
        const total = await Todo.countDocuments(query);
        res.json({
            total,
            page,
            pages: Math.ceil(total / limit),
            todos,
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
};
// ✏ Update Todo
export const updateTodo = async (req, res) => {
    try {
        const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const todo = await Todo.findOne({
            _id: new ObjectId(id),
            user: req.user._id,
        });
        if (!todo) {
            return res.status(404).json({ message: "Todo not found" });
        }
        todo.title = req.body.title || todo.title;
        todo.description = req.body.description || todo.description;
        todo.completed =
            req.body.completed !== undefined
                ? req.body.completed
                : todo.completed;
        const updatedTodo = await todo.save();
        res.json(updatedTodo);
    }
    catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};
// ❌ Delete Todo
export const deleteTodo = async (req, res) => {
    try {
        const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const todo = await Todo.findOneAndDelete({
            _id: new ObjectId(id),
            user: req.user._id,
        });
        if (!todo) {
            return res.status(404).json({ message: "Todo not found" });
        }
        todo.isDeleted = true;
        await todo.save();
        res.json({ message: "Todo soft deleted" });
    }
    catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};
//# sourceMappingURL=todoController.js.map