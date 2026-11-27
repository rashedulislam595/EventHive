import bcrypt from 'bcrypt';

export const hashPassword = async(password: string)=>{
    const hashPass = await bcrypt.hash(password,10);
    return hashPass;
}