import { LikeRepository } from "./like.repository";

export class LikeService{
    private likeRepo = new LikeRepository();

    async likeTweet(tweeId: number, userId: number){
        try{
            const result = await this.likeRepo.likeTweet(tweeId, userId);
            return result;
        }   
        catch(err){
            throw err;
        }
    }

    async dislikeTweets(tweetId: number, userId: number){
        try{
            const result = await this.likeRepo.dislikeTweet(tweetId, userId);
            return result;
        }   
        catch(err){
            throw err;
        }
    }
}