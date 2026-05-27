import { RetweetRepository } from "./retweet.repository";

export class RetweetService{

    private retweetRepo = new RetweetRepository();

    async createRetweet(tweetId: number, userId: number){
        try{
            await this.retweetRepo.createRetweet(tweetId, userId);
        }
        catch(err){
            throw err;
        }
    }

    async removeRetweet(tweetId: number, userId: number){
        try{
            await this.retweetRepo.removeRetweet(tweetId, userId);
        }
        catch(err){
            throw err;
        }
    }
}