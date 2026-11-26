import { Pool } from "pg";
import config from "./env";


export const pool = new Pool({
    connectionString: config.databaseUrl
})

export const initDB = async()=>{
    try {

        await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(100) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            role VARCHAR(50) NOT NULL DEFAULT 'attendee' CHECK (role IN ('attendee', 'organizer')),
            created_at TIMESTAMP NOT NULL DEFAULT NOW(),
            updated_at TIMESTAMP NOT NULL DEFAULT NOW()
            );
            `)

        console.log("Database connected successfully!!")
    } catch (error) {
        console.log(error)
    }
}
