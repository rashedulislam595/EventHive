import type { NextFunction, Request, Response } from "express";
import type { Role } from "../types";
import AppError from "../utils/AppError";
import jwt from 'jsonwebtoken'
import config from "../config/env";

const auth =(...roles: Role[])=>{
    return async(req:Request, res:Response, next:NextFunction)=>{
        try {
            
            const authorization = req.headers.authorization;
            
            if(!authorization){
                throw new AppError(401,"Unauthorized access!")
            }

            const tokenParts = authorization.trim().split(" ");

            const token = tokenParts.length === 2 && tokenParts[0] === "Bearer" ? tokenParts[1]: tokenParts.length === 1 ? tokenParts[0] : undefined;

            if(!token){
                throw new AppError(401, "Invalid authorization format!")
            }

            // verify token
            let decode :unknown
            try {
                decode = jwt.verify(token,config.jwt_secret_key);
            } catch {
                throw new AppError(401, "Invalid or expired token!");
            }
            // validate 
            if( typeof decode !== "object" || decode === null || !("id" in decode) || !("role" in decode)){
                throw new AppError(401, "Invalid token payload!");
            }

            const {id, role} = decode;

            if(typeof id !== "number" || !Number.isInteger(id) || !["attendee","organizer"].includes(role as string)){
                throw new AppError(401, "Invalid token payload!");
            }

            // role checking 
            if(roles.length && !roles.includes(role as Role)){
                throw new AppError(403, "Forbidden: Insufficient permissions!");
            }

            req.user={
                id ,
                role: role as Role
            }

            next();
        } catch (error) {
            next(error)
        }
    }
}

export default auth;