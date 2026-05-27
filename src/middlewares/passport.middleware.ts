import { Request, Response, NextFunction } from "express";
import passport from "passport";
import { verifyRefreshToken, generateAccessToken } from "../utils/jwt";
import { AuthService } from "../modules/auth/auth.service";

export const passportMiddleware = (req: Request, res: Response, next: NextFunction) => {
    passport.authenticate('jwt', {session: false}, async (err: Error, user: any, info: any) => {
        if(user){
            req.user = user;
            return next();
        }

        console.log("inside passport middleware");

        //access token fails
        const refreshToken = req.cookies.refreshToken;
        if(!refreshToken){
            req.flash("error", "Session expired, try login again");
            return res.status(401).redirect("/api/user/login");
        }

        try{
            const authService = new AuthService();
            //generating new access token
            console.log("regenerating access token");
            const decoded: any = verifyRefreshToken(refreshToken);
            console.log(decoded);

            const isValid = await authService.validateRefreshToken(refreshToken, decoded.id);

            if(isValid){
                const newAccessToken = generateAccessToken({id: decoded.id, email: decoded.email});
    
                res.cookie("accessToken", newAccessToken, {
                    httpOnly: true,
                    sameSite: 'strict',
                    path: "/",
                    maxAge: 10 * 1000
                });
                console.log("new access token set to cookie");
    
                req.user = decoded;
                return next();
            }
            else{
                req.flash("error", "Your session has expired, try login again");
                return res.status(401).redirect("/api/user/login");
            }
        }
        catch(err){
            res.status(401).json({message: "Invalid refresh token"});
        }
    })(req, res, next);
}