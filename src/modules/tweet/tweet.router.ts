import { Router } from "express";
import { IRoutes } from "../../common/interfaces/route.interface";
import { TweetController } from "./tweet.controller";
import { passportMiddleware } from "../../middlewares/passport.middleware";
import { upload } from "../../middlewares/multer.middleware";

export class TweetRoutes implements IRoutes{
    path= "/tweet";
    router= Router();
    controller = new TweetController();
    
    constructor(){
        this.initializeRoutes();
    }

    private initializeRoutes(){
        this.router.post("/createTweet", passportMiddleware, upload.single("tweetImage"), this.controller.createTweet);
        this.router.get("/getTweets", passportMiddleware, this.controller.getTweets);
        this.router.get("/getOtherTweets/:id", passportMiddleware, this.controller.getOtherTweets);
        this.router.post("/getChildTweets", passportMiddleware, this.controller.getChildTweets);
        this.router.get("/commentPage/:parentTweetId", passportMiddleware, this.controller.commentPage);
        this.router.get("/childCommentPage/:parentTweetId", passportMiddleware, this.controller.childCommentPage);
        this.router.get("/otherCommentPage/:parentTweetId/:otherUserId", passportMiddleware, this.controller.otherCommentPage);
        this.router.get("/otherChildCommentPage/:parentTweetId/:otherUserId", passportMiddleware, this.controller.otherChildCommentPage);
        this.router.get("/childTweetPage/:parentTweetId", passportMiddleware, this.controller.getChildTweets);
        this.router.get("/otherUserChildTweetPage/:parentTweetId/:otherUserId", passportMiddleware, this.controller.getOtherChildTweets);
        this.router.post("/deleteTweet", passportMiddleware, this.controller.deleteTweet);
    }
}