import { Router } from "express";
import { IRoutes } from "../../common/interfaces/route.interface";
import { UserController } from "./user.controller";
import { passportMiddleware } from "../../middlewares/passport.middleware";
import { cpUpload } from "../../middlewares/multer.middleware";

export class UserRoutes implements IRoutes{
    path = "/user";
    router = Router();
    controller = new UserController();

    constructor(){
        this.initializeRoutes();
    }

    private initializeRoutes(): void{
        this.router.get("/register", this.controller.registerPage);
        this.router.get("/registrationSecondPage", this.controller.registerSecondPage);
        this.router.get("/login", this.controller.loginPage);
        this.router.get("/dashboard", passportMiddleware, this.controller.dashboardPage);
        this.router.get("/forgotPassword", this.controller.forgotPasswordPage);
        this.router.get("/gmailPage", this.controller.gmailPage);
        this.router.get("/resetPassword/:id", this.controller.resetPasswordPage);
        this.router.get("/homeFeed", passportMiddleware,this.controller.homeFeedPage);
        this.router.get("/profile", passportMiddleware, this.controller.profilePage);
        this.router.get("/retweets", passportMiddleware, this.controller.retweetPage);
        this.router.get("/otherRetweets/:otherUserId", passportMiddleware, this.controller.otherRetweetPage);
        this.router.get('/replies', passportMiddleware, this.controller.repliesPage);
        this.router.get("/otherReplies/:otherUserId", passportMiddleware, this.controller.otherRepliesPage);
        this.router.patch("/editProfile", passportMiddleware, cpUpload, this.controller.editProfile);
        this.router.get("/getAllUsers", passportMiddleware, this.controller.getAllUsers);
        this.router.get("/otherUser/:id", passportMiddleware, this.controller.getOtherUser);
        this.router.get("/getFollowers/:otherUserId", passportMiddleware, this.controller.getFollowers);
        this.router.get("/getFollowings/:otherUserId", passportMiddleware, this.controller.getFollowings);
        this.router.get("/getOtherFollowers/:otherUserId", passportMiddleware, this.controller.getOtherFollowers);
        this.router.get("/getOtherFollowings/:otherUserId", passportMiddleware, this.controller.getOtherFollowing);
    }
}