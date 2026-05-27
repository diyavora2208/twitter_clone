import { pool } from "../../config/db";

export class LikeRepository{
    async likeTweet(tweetId: number, userId: number){
        try{
            const sql = "insert into likes(tweet_id, user_id) values (?,?)";
            const [result]: any = await pool.query(sql, [tweetId, userId]);
            console.log("like done");
            return result.insertId;
        }
        catch(err){
            throw err;
        }
    }

    async dislikeTweet(tweetId: number, userId: number){
        try{
            const sql = "delete from likes where tweet_id = ? and user_id = ?";
            const [result]: any = await pool.query(sql, [tweetId, userId]);
            console.log("dislike done");
            return result;
        }
        catch(err){
            throw err;
        }
    }
}