import { Request, Response } from "express"
import { FollowService } from "./follow.service";

export class FollowController{

    private followService = new FollowService();
    
    followUser = async(req: Request, res: Response) => {
        try{
            const followeeId = req.body.followeeId;
            const followerId = (req.user as any).id;
            if(followeeId == followerId){
                return res.status(403).json({message: "user cannot follow himself"});
            }

            await this.followService.followUser(followerId, followeeId);
            res.status(200).json({message: "entry successful"});
        }
        catch(err){
            console.log(err);
            res.status(500).redirect("/api/user/profile");
        }
    }

    unfollowUser = async(req: Request, res: Response) => {
        try{
            const followeeId = req.body.followeeId;
            const followerId = (req.user as any).id;
            if(followeeId == followerId){
                return res.status(403).json({message: "user cannot unfollow himself"});
            }

            await this.followService.unfollowUser(followerId, followeeId);
            res.status(200).json({message: "unfollow successful"});
        }
        catch(err){
            console.log(err);
            res.status(500).redirect("/api/user/profile");
        }
    }
}