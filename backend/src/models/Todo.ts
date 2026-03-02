import mongoose, { Document } from "mongoose";

export interface ITodo extends Document {
  title: string;
  description?: string;
  completed: boolean;
  user: mongoose.Types.ObjectId;
  dueDate?: Date;
  priority?: "low" | "medium" | "high";
  isDeleted?: boolean;
}

const todoSchema = new mongoose.Schema<ITodo>(
  {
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
  },
  { timestamps: true }
);

export default mongoose.model<ITodo>("Todo", todoSchema);