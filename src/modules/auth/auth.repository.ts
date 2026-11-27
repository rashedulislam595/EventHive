import { pool } from "../../config/db";
import type { ISignupUser } from "./auth.interface";

const signupIntoDB = async(payload: ISignupUser, hashedPassword: string)=>{
    const { name, email, role } = payload; 

    const result = await pool.query(`
        INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, COALESCE($4,'attendee')) RETURNING id, name, email, role, created_at, updated_at
        `, [name, email, hashedPassword, role]);
    return result.rows[0];
}

export const authRepository = {
    signupIntoDB
}