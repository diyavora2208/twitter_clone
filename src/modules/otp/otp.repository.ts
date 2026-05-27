import { pool } from "../../config/db";
import { ICreateOtp } from "./otp.interface";

export class OtpRepository{
    async generateOtp(data: ICreateOtp){
        try{
            const sql = "insert into otps (user_id, hashed_otp, expired_at) values (?)";
            const deleteSql = "delete from otps where user_id = ?";
            const row = await pool.query(deleteSql, [data.userId]);
            const [result]: any = await pool.query(sql, [[data.userId, data.hashedOtp, data.expiresAt]]);
            return result.insertId;
        }
        catch(err){
            throw err;
        }
    }

    async getOtp(userId: string){
        try{
            const sql = "select * from otps where user_id = ?";
            const [result] = await pool.query(sql, userId);
            return result;
        }
        catch(err){
            throw err;
        }
    }

    async getTime(id: string){
        const sql = "select * from otps where user_id = ?";
        const [time] = await pool.query(sql, id);
        return time;
    }
}