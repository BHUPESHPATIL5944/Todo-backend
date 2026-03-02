import mongoose, { Document } from "mongoose";
const todoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    completed: {
        type: Boolean,
        default: false,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    dueDate: {
        type: Date,
    },
    priority: {
        type: String,
        enum: ["low", "medium", "high"],
        default: "medium",
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
}, { timestamps: true });
export default mongoose.model("Todo", todoSchema);
//# sourceMappingURL=Todo.js.map