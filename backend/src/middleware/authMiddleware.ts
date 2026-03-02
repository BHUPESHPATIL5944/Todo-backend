import type { Request,Response,NextFunction } from "express";
import  jwt  from "jsonwebtoken";
import User from "../models/User.js";
interface AuthRequest extends Request {
    user?:any;
}
export const protect=async(
    req: AuthRequest,
    res: Response,
    next: NextFunction
)=>{
    let token;
    if ( req.headers.authorization?.startsWith("Bearer")) {
        token=req.headers.authorization.split(" ")[1];
    }
    if ( !token) {
        return res.status(401).json({message:"Not authorized token"})
    }
    try{
        const decoded: any=jwt.verify(
            token,
            process.env.JWT_SECRET as string
        );
        req.user=await User.findById(decoded.id).select("-password");
        next();
    }catch(error){
        res.status(401).json({message:"Not authorized, invalid token"});
    }
}


