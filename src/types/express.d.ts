import type { Role } from ".";


declare global {
    namespace Express{
        interface Request{
            user ?: {
                id: number,
                role: Role
            }
        }
    }
}