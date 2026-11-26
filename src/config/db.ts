import { Pool } from "pg";
import config from "./env";


export const pool = new Pool({
    connectionString: config.databaseUrl
})

export const connectToDatabase = async()=>{
    try {
        
        console.log("Database connected successfully!!")
    } catch (error) {
        console.error(error)
    }
}
