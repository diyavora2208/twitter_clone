import {Request, Response} from 'express';
import { AuthService } from '../auth/auth.service';
import { registerFirstPageSchema, registerSecondPageSchema, resetPasswordSchema } from './auth.validator';
import { generateAccessToken, generateRefreshToken } from '../../utils/jwt';
import { UserService } from '../user/user.service';

export class AuthController{
    private authService = new AuthService();
    private userService = new UserService();

    //storing partial details in session
    registerFirstPage = async(req: Request, res: Response) => {
        try{
            const data = req.body;
            const validate = await registerFirstPageSchema.safeParseAsync(data);
            if(!validate.success){
                const errMsg = validate.error.issues[0]?.message;

                if(typeof errMsg == "string"){
                    req.flash("error", errMsg);
                    req.flash("formData", data);
                }

                return res.status(400).redirect("/api/user/register");
            }
            (req.session as any).formData = data;
            res.status(200).redirect("/api/user/registrationSecondPage");
        }
        catch(err){
            console.log("registerFirstPage: ", err);
            res.status(500).json({success: false, message: "Error submitting data"});
        }
    }

    //register user
    createUser = async(req: Request, res: Response) => {
        try{
            const firstHalf = (req.session as any).formData;
            const secondHalf = req.body;
            const validate = await registerSecondPageSchema.safeParseAsync(secondHalf);

            if(!validate.success){
                const errMsg = validate.error.issues[0]?.message;

                if(typeof errMsg == "string"){
                    req.flash("error", errMsg);
                    req.flash("formData", secondHalf);
                }

                return res.redirect("/api/user/registrationSecondPage");

            }
            const data = {...firstHalf, ...secondHalf};
            const result = await this.authService.createUser(data);
            console.log("User created successfully: ", result);
            res.status(200).redirect("/api/user/login");
        }
        catch(err){
            console.log("userCreate: ", err);
            res.status(500).redirect("/api/user/register?error: InternalServerError");
        }
    }

    //login user
    loginUser = async(req: Request, res: Response) => {
        try{
            const data = req.body;
            const userCaptchaText = data.userCaptchaText  

            //check if captcha is valid or invalid
            const captchaText = (req.session as any).captchaText;
            const expirationTime = new Date((req.session as any).expTime);
            const currentTime = new Date(Date.now());           

            if(expirationTime < currentTime){
                return res.status(401).redirect("/api/user/login");
            }

            if(userCaptchaText != captchaText){
                req.flash("error", "invalid captcha");
                return res.status(500).redirect("/api/user/login");
            }

            //validate user (check if user already exist or not)
            const result = await this.authService.validateUser(data);
            const isMatch = await this.authService.matchHashedPassword(data.password, result.hashed_password);

            //update timezone
            if(isMatch){
                const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
                const userId = result.user_id;
                console.log(timeZone, userId);

                const isUpdated = await this.userService.updateTimezone(timeZone, userId);
            }

            //generate access token and set to cookie
            const token = generateAccessToken({id: result.user_id, email: result.email});
            res.cookie("accessToken", token, {
                httpOnly: true,
                sameSite: 'strict',
                secure: false,
                maxAge: 10 * 1000,
                path: "/",
            });

            if(data.rememberMe && data.rememberMe == "on"){

                //generating and storing refresh token in cookie
                const refreshToken = generateRefreshToken({id: result.user_id, email: result.email});
                const isStored = await this.authService.manageRefreshToken(refreshToken);

                res.cookie("refreshToken", refreshToken, {
                    httpOnly: true,
                    sameSite: 'strict',
                    secure: false,
                    maxAge: 7 * 24 * 60 * 60 * 1000,
                    path: '/'
                });

                return res.status(200).redirect("/api/user/homeFeed");
            }
            res.status(200).redirect("/api/user/homeFeed");
        }
        catch(err){
            req.flash("error", "Invalid username or password");
            req.flash("formData", req.body);
            res.status(500).redirect("/api/user/login");
        }
    }

    //logout user
    logoutUser = async(req: Request, res: Response) => {
        try{
            const oldRefreshToken = req.cookies.refreshToken;
            
            //delete refresh token from database
            if(req.cookies && oldRefreshToken){
                await this.authService.deleteRefreshToken(oldRefreshToken);
            }

            //setting expiration time in past to invalidate the cookie
            res.clearCookie("accessToken", {
                httpOnly: true,
            });

            //setting expiration time in past to invalidate the refresh token cookie
            res.clearCookie("refreshToken", {
                httpOnly: true,
            })

            req.flash("success", "Successfully logout");
            res.status(200).redirect("/api/user/login");
        }
        catch(err){
            req.flash("error", "Error login user");
            res.status(500).redirect("/api/user/login");
        }
    }

    //forgot password
    forgotPassword = async(req: Request, res: Response) => {
        try{
            const data = req.body;

            //check if user exist or not
            const user = await this.authService.validateUser(data);

            req.flash("formData", data);
            res.status(200).json({userId: user.user_id, username: user.username});
        }
        catch(err){
            req.flash("error", "error sending otp");
            res.status(500).redirect("/api/user/forgotPassword");
        }
    }

    //reset password
    resetPassword = async(req: Request, res: Response) => {
        try{
            const data = req.body;
            const isMatch = await this.authService.verifyUser(data);

            const validate = await resetPasswordSchema.safeParseAsync(data);

            if(!validate.success){
                const errMsg = validate.error.issues[0]?.message;
                if(typeof errMsg == "string"){
                    req.flash("error", errMsg);
                    return res.redirect(`/api/user/resetPassword/${data.userId}`);
                }
            }

            if(isMatch){
                req.flash("error", "Old and new password can't be same");
                return res.redirect(`/api/user/resetPassword/${data.userId}`);
            }

            await this.authService.updatePassword(data);

            req.flash("success", "Password reset successfully");
            res.status(200).redirect("/api/user/login");
        }
        catch(err){
            req.flash("error", "Error resetting password");
            return res.redirect("/api/user/login");
        }
    }

    //create captcha
    createCaptcha = async(req: Request, res: Response) => {
        try{
            const data = await this.authService.createCaptcha();
            (req.session as any).captchaText = data?.captchaText;
            (req.session as any).expTime = data?.expTime;
            res.type('svg').send(data?.captcha);
        }
        catch(err){
            console.log(err);
            res.status(500).json({successs: false, message: "error generating captcha"});
        }
    }
}