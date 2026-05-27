import { pool } from "../../config/db";

export class RetweetRepository{
    async createRetweet(tweetId: number, userId: number){
        try{
            const sql = "insert into retweets(tweet_id, user_id) values (?,?)";
            const [result]: any = await pool.query(sql, [tweetId, userId]);
            return result.insertId;
        }
        catch(err){
            throw err;
        }
    }

    async removeRetweet(tweetId: number, userId: number){
        try{
            const sql = "delete from retweets where tweet_id = ? and user_id = ?";
            const [result]: any = await pool.query(sql, [tweetId, userId]);
            console.log("deleted retweet");
        }
        catch(err){
            throw err;
        }
    }
}