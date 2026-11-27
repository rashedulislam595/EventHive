import bcrypt from 'bcrypt';

export const hashPassword = async(password: string)=>{
    const hashPass = await bcrypt.hash(password,10);
    return hashPass;
}

export const matchPass = async(password : string,hashPassword : string)=>{
    const match = await bcrypt.compare(password,hashPassword) 
    return match
}