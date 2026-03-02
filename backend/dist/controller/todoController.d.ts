import type { Request, Response } from "express";
interface AuthRequest extends Request {
    user?: any;
}
export declare const createTodo: (req: AuthRequest, res: Response) => Promise<void>;
export declare const getTodos: (req: AuthRequest, res: Response) => Promise<void>;
export declare const updateTodo: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const deleteTodo: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export {};
//# sourceMappingURL=todoController.d.ts.map