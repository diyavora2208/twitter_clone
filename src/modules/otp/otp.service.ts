import { hash } from "node:crypto";
import { ICreateOtp } from "./otp.interface";
import { OtpRepository } from "./otp.repository";
import bcrypt from 'bcrypt';

export class OtpService{

    private otpRepo = new OtpRepository();

    async generateOtp(userId : number){
        try{
            const otp = (Math.floor(Math.random() * 9000) + 1000);
            const hashed_otp = bcrypt.hashSync(otp.toString(), 10);
            const expired_at = new Date(Date.now() + 2 * 60 * 1000);
            const data: ICreateOtp = {
                userId: userId,
                hashedOtp: hashed_otp,
                expiresAt: expired_at
            }
            const result = await this.otpRepo.generateOtp(data);
            return otp;
        }
        catch(err){
            throw err;
        }
    }

    async getOtp(userId: string, userOtp: string){
        try{
            const [result]: any = await this.otpRepo.getOtp(userId);
            const now = new Date(Date.now());
            if(now > result.expired_at){
                return false;
            }
            const isMatch = bcrypt.compareSync(userOtp, result.hashed_otp);
            return isMatch;
        }
        catch(err){
            throw err;
        }
    }

    async getTime(id: string){
        const time: any = await this.otpRepo.getTime(id);
        return time[0];
    }
}