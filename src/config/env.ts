import dotenv from "dotenv";
import type { SignOptions } from "jsonwebtoken";
import path from "path";

dotenv.config({
    path:path.resolve(process.cwd(),".env")
});

const config={
    port: process.env.PORT,
    databaseUrl: process.env.DATABASE_URL,
    jwt_secret_key: process.env.JWT_SECRET as string,
    jwt_expires_in: process.env.JWT_EXPIRES_IN as SignOptions["expiresIn"]
}

export default config;