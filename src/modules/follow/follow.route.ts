import { Router } from "express";
import { IRoutes } from "../../common/interfaces/route.interface";
import { FollowController } from "./follow.controller";
import { passportMiddleware } from "../../middlewares/passport.middleware";

export class FollowRoutes implements IRoutes{
    path = "/follow";
    router = Router();
    controller = new FollowController();
    
    constructor(){
        this.initializeRoutes();
    }

    private initializeRoutes(){
        this.router.post("/followUser", passportMiddleware, this.controller.followUser);
        this.router.post("/unfollowUser", passportMiddleware, this.controller.unfollowUser);
    }
}