import { success } from "zod";
import { RetweetService } from "./retweet.service";
import { Request, Response } from "express";
export class RetweetController{

    private retweetService = new RetweetService();

    createRetweet = async(req: Request, res: Response) => {
        try{
            const id = req.body.tweetId;
            const userId = (req.user as any).id;
            let tweetId = 0;
            if(typeof id == "string"){
                tweetId = parseInt(id);
            }
            await this.retweetService.createRetweet(tweetId, userId);
            res.status(200).json({success: true, message: "Retweeted"});
        }
        catch(err){
            console.log(err);
            res.status(500).json({success: false, message: "internal server error"});
        }
    }

    removeRetweet = async(req: Request, res: Response) => {
        try{
            const tweetId = req.body.tweetId;
            const userId = (req.user as any).id;
            await this.retweetService.removeRetweet(tweetId, userId);
            res.status(200).json({success: true, message: "retweet removed"});
        }
        catch(err){
            console.log(err);
            res.status(500).json({success: false, message: "internal server error"})
        }
    }
}