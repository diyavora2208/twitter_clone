import { Request, Response } from "express";
import { LikeService } from "./like.service";

export class LikeController{
    private likeService = new LikeService();

    likeTweet = async(req: Request, res: Response) => {
        try{
            const userId = (req.user as any).id;
            const tweetId = req.body.tweetId;
            const result = await this.likeService.likeTweet(tweetId, userId);
            console.log(result);
            res.status(200).json({message: "like successfully"});
        }
        catch(err){
            console.log(err);
            res.status(500).json({success: false, message: "Internal server error"});
        }
    }

    dislikeTweet = async(req: Request, res: Response) => {
        try{
            const userId = (req.user as  any).id;
            const tweetId = req.body.tweetId;
            const result = await this.likeService.dislikeTweets(tweetId, userId);
            console.log(result);
            res.status(200).json({message: "dislike successfully"});
        }
        catch(err){
            console.log(err);
            res.status(500).json({success: false, message: "Internal server error"});
        }
    }
}