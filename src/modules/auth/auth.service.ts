import AppError from "../../utils/AppError";
import { hashPassword } from "../../utils/passwordHandler";
import type { ISignupUser } from "./auth.interface";
import { authRepository } from "./auth.repository";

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

export const authService = {
    signup
}