import { pool } from "../../config/db";
import { verifyRefreshToken } from "../../utils/jwt";

export class AuthRepository{

    //storing refresh token in db
    storeRefreshToken = async (refreshToken: string, hashed_token: string) => {
        try{
            const decoded: any = verifyRefreshToken(refreshToken);
            const expiresAt = new Date(decoded.exp * 1000);
            const id = decoded.id;
            const sql = "insert into refresh_tokens(user_id, hashed_token, expires_at) values (?, ?, ?)";

            const [rows]: any = await pool.query(sql, [id, hashed_token, expiresAt]);
            const rowCount = rows.affectedRows;

            return rowCount;
        }
        catch(err){
            console.log(err);
            throw err;
        }
    }

    //deleting refresh token when user logs out
    deleteRefreshToken = async(refreshToken: string) => {
        try{
            const decoded: any = verifyRefreshToken(refreshToken);
            const sql = "delete from refresh_tokens where user_id = ?";
            const result = await pool.query(sql, [decoded.id]);
        }
        catch(err){
            console.log(err);
            throw err;
        }
    }

    getRefreshToken = async(userId: number) => {
        try{
            const sql = "select hashed_token from refresh_tokens where user_id = ?";
            const [token] = await pool.query(sql, userId);
            return token;
        }
        catch(err){
            console.log(err);
            throw err;
        }
    }

    checkPassword = async(data: any) => {
        try{
            const sql = "select hashed_password from users where user_id = ?";
            const [result]: any = await pool.query(sql, data.userId);
            return result[0].hashed_password;
        }
        catch(err){
            throw err;
        }
    }

    updatePassword = async(data: any) => {
        try{
            const sql = "update users set hashed_password = ? where user_id = ? " ;
            await pool.query(sql, [data.hashedPassword, data.userId]);
            console.log("password reset successfully");
        }
        catch(err){
            throw err;
        }
    }
}