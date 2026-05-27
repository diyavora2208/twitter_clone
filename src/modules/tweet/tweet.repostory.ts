import { pool } from "../../config/db";
import { ICreateTweet, IViewTweet } from "./tweet.interface";

export class TweetRepository{

    //create tweet
    async createTweet(data: ICreateTweet){
        try{
            const sql = "insert into tweets (user_id, content, tweet_image_path, parent_tweet_id) values (?)";
            const [result]: any = await pool.query(sql, [[data.userId, data.tweetContent, data.tweetImagePath, data.parentTweetId]]);
            return result.insertId;
        }
        catch(err){
            throw err;
        }
    }

    //feed page tweets
    async getFeedTweets(userId: number){
        try{
            const sql = `select t.*, u.*, (case when l.user_id is not null then 1 else 0 end) as is_liked, (case when r.user_id is not null then 1 else 0 end) as is_retweeted, (select count(*) from likes where tweet_id = t.tweet_id) as likes_count, (select count(*) from tweets where parent_tweet_id = t.tweet_id) as comment_counts, (select count(*) from retweets where tweet_id = t.tweet_id) as retweet_counts from tweets t join users u on t.user_id = u.user_id left join follow f on f.followee_id = t.user_id and f.follower_id = ? left join likes l on l.tweet_id = t.tweet_id and l.user_id = ? left join retweets r on r.tweet_id = t.tweet_id and r.user_id = ? where t.is_deleted = 0 and t.parent_tweet_id is null and (f.follower_id is not null or u.user_id = ?) order by t.created_at desc;`;
            const [result] = await pool.query(sql, [userId, userId, userId, userId]);
            const tweets : IViewTweet[] = (result as any).map((row: any) => ({
                tweetId: row.tweet_id,
                userId: row.user_id,
                content: row.content,
                tweetImgPath: row.tweet_image_path,
                parentTweetId: row.parent_tweet_id,
                createdAt: row.created_at,
                username: row.username,
                email: row.email,
                fullName: row.full_name,
                profilePicPath: row.profile_picture_path,
                timezone: row.timezone,
                isLiked: row.is_liked,
                isRetweeted: row.is_retweeted,
                likesCounts: row.likes_count,
                commentCounts: row.comment_counts,
                retweetCounts: row.retweet_counts
            }));
            return tweets;
        }
        catch(err){
            throw err;
        }
    }

    //logged in users tweets
    async getTweets(userId: number){
        try{
            console.log(userId);
            const sql = "select t.*, u.*, (case when l.user_id is not null then 1 else 0 end) as is_liked, (case when r.user_id is not null then 1 else 0 end) as is_retweeted, (select count(*) from likes where tweet_id = t.tweet_id) as likes_count, (select count(*) from tweets where parent_tweet_id = t.tweet_id and is_deleted = 0) as comment_counts, (select count(*) from retweets where tweet_id = t.tweet_id) as retweet_counts from tweets t join users u on t.user_id = u.user_id left join likes l on l.tweet_id = t.tweet_id and l.user_id = ? left join retweets r on r.tweet_id = t.tweet_id and r.user_id = ? where t.user_id = ? and t.parent_tweet_id is null and t.is_deleted = 0 order by t.created_at DESC";
            const [result]: any = await pool.query(sql, [userId, userId, userId]);
            return result;
        }
        catch(err){
            throw err;
        }
    }

    //logged in user retweets
    async getRetweets(userId: number){
        try{
            const sql = `select ts.*, u.*, (case when l.user_id is not null then 1 else 0 end) as is_liked, (case when r.user_id is not null then 1 else 0 end) as is_retweeted, (select count(*) from likes where tweet_id = ts.tweet_id) as likes_count, (select count(*) from tweets where parent_tweet_id = ts.tweet_id and is_deleted = 0) as comment_counts, (select count(*) from retweets where tweet_id = ts.tweet_id) as retweet_counts from tweets ts join users u on u.user_id = ts.user_id join retweets r on r.user_id = ? and r.tweet_id = ts.tweet_id left join likes l on l.tweet_id = ts.tweet_id and l.user_id = ? where ts.is_deleted = 0 order by r.created_at desc;`
            const [result]: any = await pool.query(sql, [userId, userId]);
            const tweets: IViewTweet[] = (result as any).map((row: any) => ({
                tweetId : row.tweet_id,
                userId: row.user_id,
                content: row.content,
                tweetImgPath: row.tweet_image_path,
                parentTweetId: row.parent_tweet_id,
                createdAt: row.created_at,
                username: row.username,
                email: row.email,
                fullName: row.full_name,
                profilePicPath: row.profile_picture_path,
                timezone: row.timezone,
                isLiked: row.is_liked,
                isRetweeted: row.is_retweeted,
                likesCounts: row.likes_count,
                commentCounts: row.comment_counts,
                retweetCounts: row.retweet_counts
            }));
            return tweets;
        }
        catch(err){
            throw err;
        }
    }

    //logged in user replies
    async getReplies(userId: number){
        try{
            const sql = "select t.*, u.*, (case when l.user_id is not null then 1 else 0 end) as is_liked, (case when r.user_id is not null then 1 else 0 end) as is_retweeted, (select count(*) from likes where tweet_id = t.tweet_id) as likes_count, (select count(*) from tweets where parent_tweet_id = t.tweet_id and is_deleted = 0) as comment_counts, (select count(*) from retweets where tweet_id = t.tweet_id) as retweet_counts from tweets t join users u on t.user_id = u.user_id left join likes l on l.tweet_id = t.tweet_id and l.user_id = ? left join retweets r on r.tweet_id = t.tweet_id and r.user_id = ? where t.user_id = ? and t.parent_tweet_id is not null and t.is_deleted = 0 order by t.created_at DESC";
            const [result]: any = await pool.query(sql, [userId, userId, userId]);
            const replies: IViewTweet[] = (result as any).map((row: any) => ({
                tweetId : row.tweet_id,
                userId: row.user_id,
                content: row.content,
                tweetImgPath: row.tweet_image_path,
                parentTweetId: row.parent_tweet_id,
                createdAt: row.created_at,
                username: row.username,
                email: row.email,
                fullName: row.full_name,
                profilePicPath: row.profile_picture_path,
                timezone: row.timezone,
                isLiked: row.is_liked,
                isRetweeted: row.is_retweeted,
                likesCounts: row.likes_count,
                commentCounts: row.comment_counts,
                retweetCounts: row.retweet_counts
            }));
            return replies;
        }
        catch(err){
            throw err;
        }
    }

    //other user all tweets
    async getOtherUserTweets(userId: number, otherUserId: number){
        try{
            const sql = "select t.*, u.*, (case when l.user_id is not null then 1 else 0 end) as is_liked,(case when r.user_id is not null then 1 else 0 end) as is_retweeted, (select count(*) from likes where tweet_id = t.tweet_id) as likes_count, (select count(*) from tweets where parent_tweet_id = t.tweet_id and is_deleted = 0) as comment_counts, (select count(*) from retweets where tweet_id = t.tweet_id) as tweet_counts from tweets t join users u on t.user_id = u.user_id left join likes l on l.tweet_id = t.tweet_id and l.user_id = ? left join retweets r on r.tweet_id = t.tweet_id and r.user_id = ? where t.user_id = ? and t.parent_tweet_id is null and t.is_deleted = 0 order by t.created_at DESC;";
            const [result] = await pool.query(sql, [userId, userId, otherUserId]);
            return result;
        }
        catch(err){
            throw err;
        }
    }

    //get other user replies
    async getOtherReplies(userId: number, otherUserId: number){
        try{
            const sql = "select t.*, u.*, (case when l.user_id is not null then 1 else 0 end) as is_liked,(case when r.user_id is not null then 1 else 0 end) as is_retweeted, (select count(*) from likes where tweet_id = t.tweet_id) as likes_count, (select count(*) from tweets where parent_tweet_id = t.tweet_id and is_deleted = 0) as comment_counts, (select count(*) from retweets where tweet_id = t.tweet_id) as tweet_counts from tweets t join users u on t.user_id = u.user_id left join likes l on l.tweet_id = t.tweet_id and l.user_id = ? left join retweets r on r.tweet_id = t.tweet_id and r.user_id = ? where t.user_id = ? and t.parent_tweet_id is not null and t.is_deleted = 0 order by t.created_at DESC;";
            const [result] = await pool.query(sql, [userId, userId, otherUserId]);
            const replies: IViewTweet[] = (result as any).map((row: any) => ({
                tweetId : row.tweet_id,
                userId: row.user_id,
                content: row.content,
                tweetImgPath: row.tweet_image_path,
                parentTweetId: row.parent_tweet_id,
                createdAt: row.created_at,
                username: row.username,
                email: row.email,
                fullName: row.full_name,
                profilePicPath: row.profile_picture_path,
                timezone: row.timezone,
                isLiked: row.is_liked,
                isRetweeted: row.is_retweeted,
                likesCounts: row.likes_count,
                commentCounts: row.comment_counts,
                retweetCounts: row.tweet_counts
            }));
            return replies;
        }
        catch(err){
            throw err;
        }
    }

    //get other user retweets
    async getOtherRetweets(userId: number, otherUserId: number){
        try{
            const sql = `select ts.*, u.*, (case when l.user_id is not null then 1 else 0 end) as is_liked, exists(select 1 from retweets where user_id = 1 and tweet_id = ts.tweet_id) as is_retweeted, (select count(*) from likes where tweet_id = ts.tweet_id) as likes_count, (select count(*) from tweets where parent_tweet_id = ts.tweet_id and is_deleted = 0) as comment_counts, (select count(*) from retweets where tweet_id = ts.tweet_id) as retweet_counts from tweets ts join users u on u.user_id = ts.user_id join retweets rt on rt.user_id = ? and rt.tweet_id = ts.tweet_id left join likes l on l.tweet_id = ts.tweet_id and l.user_id = ? where ts.is_deleted = 0 order by rt.created_at desc;`
            const [result]: any = await pool.query(sql, [otherUserId, userId]);
            const tweets: IViewTweet[] = (result as any).map((row: any) => ({
                tweetId : row.tweet_id,
                userId: row.user_id,
                content: row.content,
                tweetImgPath: row.tweet_image_path,
                parentTweetId: row.parent_tweet_id,
                createdAt: row.created_at,
                username: row.username,
                email: row.email,
                fullName: row.full_name,
                profilePicPath: row.profile_picture_path,
                timezone: row.timezone,
                isLiked: row.is_liked,
                isRetweeted: row.is_retweeted,
                likesCounts: row.likes_count,
                commentCounts: row.comment_counts,
                retweetCounts: row.retweet_counts
            }));
            return tweets;
        }
        catch(err){
            throw err;
        }
    }

    //for comment page (logged in user)
    async getTweet(parentTweetId: number, userId: number){
        try{
            const sql = "select t.*, u.*, (case when l.user_id is not null then 1 else 0 end) as is_liked, (case when r.user_id is not null then 1 else 0 end) as is_retweeted,(select count(*) from likes where tweet_id = t.tweet_id) as likes_count, (select count(*) from tweets where parent_tweet_id = t.parent_tweet_id and is_deleted = 0) as comment_counts from tweets t join users u on t.user_id = u.user_id left join likes l on l.tweet_id = t.tweet_id and l.user_id = ? left join retweets r on r.tweet_id = t.tweet_id and r.user_id = ? where t.user_id = ? and t.parent_tweet_id is null and t.tweet_id = ? and t.is_deleted = 0"
            const [result]: any = await pool.query(sql, [userId, userId, userId, parentTweetId]);
            console.log(result);
            return result;
        }
        catch(err){
            throw err;
        }
    }

    //for comment page (for other user)
    async getOtherTweet(parentTweetId: number, userId: number, otherUserId: number){
        try{
            const sql = "select t.*, u.*, (case when l.user_id is not null then 1 else 0 end) as is_liked, (case when r.user_id is not null then 1 else 0 end) as is_retweeted,(select count(*) from likes where tweet_id = t.tweet_id) as likes_count, (select count(*) from tweets where parent_tweet_id = t.tweet_id and is_deleted = 0) as comment_counts, (select count(*) from retweets where tweet_id = t.tweet_id) as retweet_counts from tweets t join users u on t.user_id = u.user_id left join likes l on l.tweet_id = t.tweet_id and l.user_id = ? left join retweets r on r.tweet_id = t.tweet_id and r.user_id = ? where t.user_id = ? and t.parent_tweet_id is null and t.tweet_id = ? and t.is_deleted = 0"
            const [result]: any = await pool.query(sql, [userId, userId, otherUserId, parentTweetId]);
            return result;
        }
        catch(err){
            throw err;
        }
    }

    //parent tweet of logged in user 
    async getChildTweet(parentTweetId: number, userId: number){
        try{
            const sql = "select t.*, u.*, (case when l.user_id is not null then 1 else 0 end) as is_liked, (case when r.user_id is not null then 1 else 0 end) as is_retweeted,(select count(*) from likes where tweet_id = t.tweet_id) as likes_count, (select count(*) from tweets where parent_tweet_id = t.tweet_id and is_deleted = 0) as comment_counts, (select count(*) from retweets where tweet_id = ?) as retweet_counts from tweets t join users u on t.user_id = u.user_id left join likes l on l.tweet_id = t.tweet_id and l.user_id = ? left join retweets r on r.tweet_id = t.tweet_id and r.user_id = ? where t.user_id = ? and t.tweet_id = ? and t.is_deleted = 0"
            const [result]: any = await pool.query(sql, [parentTweetId, userId, userId, userId, parentTweetId]);
            return result;
        }
        catch(err){
            throw err;
        }   
    }

    //child tweets of logged in user
    async getChildTweets(userId: number, tweetId: number){
        try{
            const sql = "select c.*, u.*, (case when l.user_id is not null then 1 else 0 end) as is_liked,(case when r.user_id is not null then 1 else 0 end) as is_retweeted,(select count(*) from likes where tweet_id = c.tweet_id) as likes_count, (select count(*) from tweets where parent_tweet_id = c.tweet_id and is_deleted = 0) as comment_counts, (select count(*) from retweets where tweet_id = c.tweet_id) as retweet_counts from tweets t left join tweets c on t.tweet_id = c.parent_tweet_id and t.tweet_id = ? join users u on c.user_id = u.user_id left join likes l on l.tweet_id = c.tweet_id and l.user_id = ? left join retweets r on r.tweet_id = c.tweet_id and r.user_id = ? where t.user_id = ? and t.tweet_id = c.parent_tweet_id and c.is_deleted = 0;"
            const [result] = await pool.query(sql, [tweetId, userId, userId, userId]);
            return result;
        }
        catch(err){
            throw err;
        }
    }

    //parent tweet for other user
    async getOtherChildTweet(parentTweetId: number, userId: number, otherUserId: number){
        try{
            const sql = "select t.*, u.*, (case when l.user_id is not null then 1 else 0 end) as is_liked, (case when r.user_id is not null then 1 else 0 end) as is_retweeted,(select count(*) from likes where tweet_id = t.tweet_id) as likes_count, (select count(*) from tweets where parent_tweet_id = t.tweet_id and is_deleted = 0) as comment_counts, (select count(*) from retweets where tweet_id = ?) as retweet_counts from tweets t join users u on t.user_id = u.user_id left join likes l on l.tweet_id = t.tweet_id and l.user_id = ? left join retweets r on r.tweet_id = t.tweet_id and r.user_id = ? where t.user_id = ? and t.tweet_id = ? and t.is_deleted = 0"
            const [result]: any = await pool.query(sql, [parentTweetId, userId, userId, otherUserId, parentTweetId]);
            return result;
        }
        catch(err){
            throw err;
        }
    }

    //child tweets for other user
    async getOtherChildTweets(userId: number, otherUserId: number, tweetId: number){
        try{
            const sql = "select c.*, u.*, (case when l.user_id is not null then 1 else 0 end) as is_liked,(case when r.user_id is not null then 1 else 0 end) as is_retweeted,(select count(*) from likes where tweet_id = c.tweet_id) as likes_count, (select count(*) from tweets where parent_tweet_id = c.tweet_id and is_deleted = 0) as comment_counts, (select count(*) from retweets where tweet_id = c.tweet_id) as retweet_counts from tweets t left join tweets c on t.tweet_id = c.parent_tweet_id and t.tweet_id = ? join users u on c.user_id = u.user_id left join likes l on l.tweet_id = c.tweet_id and l.user_id = ? left join retweets r on r.tweet_id = c.tweet_id and r.user_id = ? where t.user_id = ? and t.tweet_id = c.parent_tweet_id and c.is_deleted = 0;"
            const [result] = await pool.query(sql, [tweetId, userId, userId, otherUserId]);
            return result;
        }
        catch(err){
            throw err;
        }
    }

    //delete tweet
    async deleteTweet(tweetId: number){
        try{
            const sql = "update tweets set is_deleted = 1 where tweet_id = ? or parent_tweet_id = ?";
            const [result]: any = await pool.query(sql, [tweetId, tweetId]);
            console.log("tweet deleted");
        }
        catch(err){
            throw err;
        }
    }
}