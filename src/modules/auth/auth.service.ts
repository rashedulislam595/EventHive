import config from "../../config/env";
import AppError from "../../utils/AppError";
import { hashPassword, matchPass } from "../../utils/passwordHandler";
import type { ILoginUser, ISignupUser } from "./auth.interface";
import { authRepository } from "./auth.repository";
import jwt, { type SignOptions } from 'jsonwebtoken'

const signup = async (payload: ISignupUser) => {
    try {
        const { password } = payload;

        const hashedPassword = await hashPassword(password);
        return await authRepository.signupIntoDB(payload, hashedPassword);
    } catch (error: unknown) {
        if (error instanceof Error && "code" in error && error.code === "23505") {
            throw new AppError(409, "Email already registered")
        }
        throw error;
    }

}

const login = async(payload:ILoginUser)=>{
    try {
        const {email,password} = payload;
        
        const user = await authRepository.loginIntoDB(email);

        if(user.rowCount === 0){
            throw new AppError(401,"Invalid email or password")
        }
        const matchPassword = await matchPass(password,user.rows[0].password);
        
        if(!matchPassword){
            throw new AppError(401,"Invalid email or password")
        }

        const jwtPayload = {
            id:user.rows[0].id,
            role:user.rows[0].role
        }

        const token = jwt.sign(jwtPayload,config.jwt_secret_key,{
            expiresIn:config.jwt_expires_in 
        })
        console.log(typeof user.rows[0].id)

        const userPayload = {
            id:user.rows[0].id,
            name:user.rows[0].name,
            email:user.rows[0].email,
            role:user.rows[0].role
        }

        return {token, user:userPayload}

    } catch (error) {
        throw error
    }
}

export const authService = {
    signup,
    login
}