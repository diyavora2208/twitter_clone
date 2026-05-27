import { Router } from "express";
import { IRoutes } from "../../common/interfaces/route.interface";
import { LikeController } from "./like.controller";
import { passportMiddleware } from "../../middlewares/passport.middleware";

export class LikeRoutes implements IRoutes{
    path = "/like";
    router = Router();
    controller = new LikeController();

    constructor(){
        this.initializeRoutes();
    }

    private initializeRoutes(){
        this.router.post("/likeTweet", passportMiddleware, this.controller.likeTweet);
        this.router.post("/dislikeTweet", passportMiddleware, this.controller.dislikeTweet);
    }
}