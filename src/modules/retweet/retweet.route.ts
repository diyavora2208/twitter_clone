import { Router } from "express";
import { IRoutes } from "../../common/interfaces/route.interface";
import { RetweetController } from "./retweet.controller";
import { passportMiddleware } from "../../middlewares/passport.middleware";

export class RetweetRoutes implements IRoutes{
    path = "/retweet";
    router = Router();
    controller = new RetweetController();

    constructor(){
        this.initializeRoutes();
    }

    private initializeRoutes(){
        this.router.post("/createRetweet", passportMiddleware, this.controller.createRetweet);
        this.router.post("/removeRetweet", passportMiddleware, this.controller.removeRetweet);
    }
}