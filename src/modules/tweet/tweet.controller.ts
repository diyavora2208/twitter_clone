import { UserService } from "../user/user.service";
import { IChildTweet, ICreateTweet } from "./tweet.interface";
import { TweetService } from "./tweet.service";
import { Request, Response } from "express";

export class TweetController{
    private tweetService = new TweetService();
    private userService = new UserService();

    createTweet = async(req: Request, res: Response) => {
        try{
            const userId = (req.user as any)?.id;
            const tweetContent = req.body.tweetContent || null;
            const tweetImagePath = req.file?.filename || null;
            const parentTweetId = req.body.parentTweetId || null;
            console.log("create tweet", userId, parentTweetId);
            
            const data : ICreateTweet = {
                userId : userId,
                tweetContent: tweetContent,
                tweetImagePath: tweetImagePath,
                parentTweetId: parentTweetId
            }

            const result = await this.tweetService.createTweet(data);
            console.log("tweet created: ",result);
            const backURL = req.get('Referrer') || '/';
            res.status(200).redirect(backURL);
            // res.status(200).redirect("/api/user/profile");
        }
        catch(err){
            console.log(err);
            req.flash("err", "error posting tweet");
            res.status(500).redirect("/api/user/profile");
        }
    }

    getTweets = async(req: Request, res: Response) => {
        try{
            const userId = (req.user as any)?.id;
            const result = await this.tweetService.getTweets(userId);
            res.status(200).json({tweets: result});
        }
        catch(err){
            console.log(err);
            res.status(500).json({success: false, message: "Internal server error"});
        }
    }

    getOtherTweets = async(req: Request, res: Response) => {
        try{
            const otherUserId: any = req.params.id;
            const userId = (req.user as any).id;
            const result = await this.tweetService.getOtherUserTweets(userId, otherUserId);
            res.status(200).json({tweets: result});
        }
        catch(err){
            console.log(err);
            res.status(500).json({success: false, message: "Internal server error"});
        }
    }

    getChildTweets = async(req: Request, res: Response) => {
        try{
            const userId = (req.user as any).id;
            const tweetId = req.params.parentTweetId;
            console.log("childController", userId, tweetId);
            let id: number = 0;
            if(typeof tweetId == "string"){
                id = parseInt(tweetId);
            }
            const result = await this.tweetService.getChildTweets(userId, id);
            const parentTweet = await this.tweetService.getChildTweet(id, userId);
            const childTweets: IChildTweet[] = (result as any).map((child: any) => ({
                tweetId: child.tweet_id,
                userId: child.user_id,
                content: child.content,
                tweetImgPath: child.tweet_image_path,
                parentTweetId: child.parent_tweet_id,
                qouteTweetId: child.qoute_tweet_id,
                createdAt: child.created_at,
                updatedAt: child.updated_at,
                fullName: child.full_name,
                username: child.username,
                email: child.email,
                profilePicPath: child.profile_picture_path,
                timezone: child.timezone,
                isLiked: child.is_liked,
                isRetweeted: child.is_retweeted,
                likesCount: child.likes_count,
                commentCount: child.comment_counts,
                retweetCount: child.retweet_counts
            }));
            res.status(200).render("tweet/childTweetPage", {childTweets: childTweets, parentTweet: parentTweet[0]});
        }
        catch(err){
            console.log(err);
            res.status(500).json({success: false, message: "internal server error"});
        }
    }

    getOtherChildTweets = async(req: Request, res: Response) => {
        try{
            const userId = (req.user as any).id;
            const tweetId = req.params.parentTweetId;
            const otherId = req.params.otherUserId;
            let id: number = 0, otherUserId: number = 0;
            if(typeof tweetId == "string" && typeof otherId == "string"){
                id = parseInt(tweetId);
                otherUserId = parseInt(otherId);
            }
            const result = await this.tweetService.getOtherChildTweets(userId, otherUserId, id);
            const parentTweet = await this.tweetService.getOtherChildTweet(id, userId, otherUserId);
            const childTweets: IChildTweet[] = (result as any).map((child: any) => ({
                tweetId: child.tweet_id,
                userId: child.user_id,
                content: child.content,
                tweetImgPath: child.tweet_image_path,
                parentTweetId: child.parent_tweet_id,
                qouteTweetId: child.qoute_tweet_id,
                createdAt: child.created_at,
                updatedAt: child.updated_at,
                fullName: child.full_name,
                username: child.username,
                email: child.email,
                profilePicPath: child.profile_picture_path,
                timezone: child.timezone,
                isLiked: child.is_liked,
                likesCount: child.likes_count,
                commentCount: child.comment_counts,
                retweetCount: child.retweet_counts
            }));
            res.status(200).render("tweet/otherChildTweetPage", {childTweets: childTweets, parentTweet: parentTweet[0]});
        }
        catch(err){
            console.log(err);
            res.status(500).json({success: false, message: "internal server error"});
        }
    }

    commentPage = async(req: Request, res: Response) => {
        try{
            const parentTweetId = req.params.parentTweetId;
            const userId = (req.user as any).id;
            console.log(parentTweetId,userId);
            let id: number = 0;
            if(typeof parentTweetId == "string"){
                id = parseInt(parentTweetId);
            }
            const result = await this.tweetService.getTweet(id, userId);
            res.status(200).render("tweet/commentPage", {tweet: result[0]});
        }
        catch(err){
            console.log(err);
            res.status(200).json({success: true, message: "internal server error"});
        }
    }

    childCommentPage = async(req: Request, res: Response) => {
        try{
            const parentTweetId = req.params.parentTweetId;
            const userId = (req.user as any).id;
            let id: number = 0;
            if(typeof parentTweetId == "string"){
                id = parseInt(parentTweetId);
            }
            const result = await this.tweetService.getChildTweet(id, userId);
            res.status(200).render("tweet/commentPage", {tweet: result[0]});
        }
        catch(err){
            console.log(err);
            res.status(200).json({success: true, message: "internal server error"});
        }
    }

    otherCommentPage = async(req: Request, res: Response) => {
        try{
            const parentTweetId = req.params.parentTweetId;
            const otherId = req.params.otherUserId;
            const userId = (req.user as any).id;
            console.log(parentTweetId, otherId, userId);
            const user = await this.userService.findUserByEmail((req.user as any).email);
            let id: number = 0, otherUserId: number = 0;
            if(typeof parentTweetId == "string" && typeof otherId == "string"){
                id = parseInt(parentTweetId);
                otherUserId = parseInt(otherId);
            }
            const result = await this.tweetService.getOtherTweet(id, userId, otherUserId);
            res.status(200).render("tweet/otherCommentPage", {tweet: result[0], user: user[0]});
        }
        catch(err){
            console.log(err);
            res.status(200).json({success: true, message: "internal server error"});
        }
    }

    otherChildCommentPage = async(req: Request, res: Response) => {
        try{
            const parentTweetId = req.params.parentTweetId;
            const otherId = req.params.otherUserId;
            const userId = (req.user as any).id;
            const user = await this.userService.findUserByEmail((req.user as any).email);
            let id: number = 0, otherUserId: number = 0;
            if(typeof parentTweetId == "string" && typeof otherId == "string"){
                id = parseInt(parentTweetId);
                otherUserId = parseInt(otherId);
            }
            const result = await this.tweetService.getOtherChildTweet(id, userId, otherUserId);
            res.status(200).render("tweet/otherCommentPage", {tweet: result[0], user: user[0]});
        }
        catch(err){
            console.log(err);
            res.status(200).json({success: true, message: "internal server error"});
        }
    }

    //delete tweet
    deleteTweet = async(req: Request, res: Response) => {
        try{
            const tweetId = req.body.tweetId;
            await this.tweetService.deleteTweet(tweetId);
            const backURL = req.get('Referrer') || '/';
            console.log(backURL);
            res.status(200).redirect(backURL);
        }
        catch(err){
            console.log(err);
            res.status(200).json({success: true, message: "internal server error"});
        }
    }
}