import { Strategy, StrategyOptions } from 'passport-jwt';
import passport from 'passport';
import {env} from "./index";
import { Request } from 'express';
import { UserService } from '../modules/user/user.service';

const cookieExtractor = (req: Request) => {
    if(req && req.cookies && req.cookies.accessToken){
        return req.cookies.accessToken;
    }
    else{
        return null;
    }
}

const opts: StrategyOptions = {
    jwtFromRequest: cookieExtractor,
    secretOrKey: env.ACCESS_TOKEN || "access_token_secret",
}

const userService = new UserService();

passport.use(
    new Strategy(opts, async(jwt_payload, done) => {
        try{
            const [user] = await userService.findUserByEmail(jwt_payload.email);
            
            if(user){
                return done(null, jwt_payload);
            }
            else{
                return done(null, false);
            }
        }
        catch(err){
            console.log(err);
            return done(err, false);
        }
    })
)
