import { ICreateTweet } from "./tweet.interface";
import { TweetRepository } from "./tweet.repostory";

export class TweetService{
    private tweetRepo = new TweetRepository();

    async createTweet(data: ICreateTweet){
        try{
            const result = await this.tweetRepo.createTweet(data);
            return result;
        }
        catch(err){
            throw err;
        }
    }

    async getFeedTweets(userId: number){
        try{
            const tweets = await this.tweetRepo.getFeedTweets(userId);
            return tweets;
        }
        catch(err){
            throw err;
        }
    }

    async getRetweets(userId: number){
        try{
            const result = await this.tweetRepo.getRetweets(userId);
            return result;
        }
        catch(err){
            throw err;
        }
    }

    async getReplies(userId: number){
        try{
            const replies = await this.tweetRepo.getReplies(userId);
            return replies;
        }
        catch(err){
            throw err;
        }
    }

    async getTweets(userId: number){
        try{
            const result = await this.tweetRepo.getTweets(userId);
            return result;
        }
        catch(err){
            throw err;
        }
    }

    async getOtherUserTweets(userId: number, otherUserId: number){
        try{
            const result = await this.tweetRepo.getOtherUserTweets(userId, otherUserId);
            return result;
        }
        catch(err){
            throw err;
        }
    }

    async getOtherReplies(userId: number, otherUserId: number){
        try{
            const result = await this.tweetRepo.getOtherReplies(userId, otherUserId);
            return result;
        }
        catch(err){
            throw err;
        }
    }

    async getOtherRetweets(userId: number, otherUserId: number){
        try{
            const result = await this.tweetRepo.getOtherRetweets(userId, otherUserId);
            return result;
        }
        catch(err){
            throw err;
        }
    }

    async getChildTweets(userId: number, tweetId: number){
        try{
            const result = await this.tweetRepo.getChildTweets(userId, tweetId);
            return result;
        }
        catch(err){
            throw err;
        }
    }

    //for comment page
    async getTweet(parentTweetId: number, userId: number){
        try{
            const result = await this.tweetRepo.getTweet(parentTweetId, userId);
            return result;
        }
        catch(err){
            throw err;
        }
    }

    async getOtherTweet(parentTweetId: number, userId: number, otherUserId: number){
        try{
            const result = await this.tweetRepo.getOtherTweet(parentTweetId, userId, otherUserId);
            return result;
        }
        catch(err){
            throw err;
        }
    }

    async getChildTweet(parentTweetId: number, userId: number){
        try{
            const result = await this.tweetRepo.getChildTweet(parentTweetId, userId);
            return result;
        }
        catch(err){
            throw err;
        }
    }

    async getOtherChildTweet(parentTweetId: number, userId: number, otherUserId: number){
        try{
            const result = await this.tweetRepo.getOtherChildTweet(parentTweetId, userId, otherUserId);
            return result;
        }
        catch(err){
            throw err;
        }
    }

    async getOtherChildTweets(userId: number, otherUserId: number, tweetId: number){
        try{
            const result = await this.tweetRepo.getOtherChildTweets(userId, otherUserId, tweetId);
            return result;
        }
        catch(err){
            throw err;
        }
    }

    //delete tweet
    async deleteTweet(tweetId: number){
        try{
            await this.tweetRepo.deleteTweet(tweetId);
        }
        catch(err){
            throw err;
        }
    }
}