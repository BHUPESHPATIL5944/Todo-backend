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
declare const _default: mongoose.Model<ITodo, {}, {}, {}, mongoose.Document<unknown, {}, ITodo, {}, mongoose.DefaultSchemaOptions> & ITodo & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, ITodo>;
export default _default;
//# sourceMappingURL=Todo.d.ts.map