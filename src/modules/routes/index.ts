import { Router } from "express";
import { IRoutes } from "../../common/interfaces/route.interface";
import { AuthRoutes } from "../auth/auth.route";
import { UserRoutes } from "../user/user.route";
import { OtpRoutes } from "../otp/otp.route";
import { TweetRoutes } from "../tweet/tweet.router";
import { FollowRoutes } from "../follow/follow.route";
import { LikeRoutes } from "../likes/like.router";
import { RetweetRoutes } from "../retweet/retweet.route";

export function buildApiRouter(): Router{
    const router = Router();

    const routes: IRoutes[] = [
        new AuthRoutes(),
        new UserRoutes(),
        new OtpRoutes(),
        new TweetRoutes(),
        new FollowRoutes(),
        new LikeRoutes(),
        new RetweetRoutes()
    ]

    routes.forEach((route) => {
        router.use(route.path, route.router);
    });

    return router;
}