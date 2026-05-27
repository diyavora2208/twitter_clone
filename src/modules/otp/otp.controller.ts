import { OtpService } from "./otp.service";
import { Request, Response } from "express";

export class OtpController{
    private otpService = new OtpService();

    otpPage = (req: Request, res: Response) => {
        try{
            const id = req.params.id;
            res.status(200).render("otpPage", {id: id});
        }
        catch(err){
            console.log("otpPage: ", err);
            res.status(500).json({success: false, message: "Error rendering page"});
        }
    }

    generateOtp = async (req: Request, res: Response) => {
        try{
            const id = req.params.id;
            if(typeof id != "string"){
                return res.status(500).json({success: false, message: "Invalid user id"});
            }
            const otp = await this.otpService.generateOtp(parseInt(id));
            res.status(200).json({otp: otp});
        }
        catch(err){
            console.log(err);
        }
    }

    verifyOtp = async(req: Request, res: Response) => {
        try{
            const data = req.body;
            const otp = data.otp;
            const userOtp = otp.join("");

            const isMatch = await this.otpService.getOtp(data.userId, userOtp);

            if(isMatch){
                res.status(200).redirect(`/api/user/resetPassword/${data.userId}`);
            }
            else{
                req.flash("error", "Invalid otp");
                return res.status(401).redirect(`/api/otp/otpPage/${data.userId}`);
            }
        }
        catch(err){
            console.log(err);
            res.status(500).json({success: false, message: "internal server error"});
        }
    }

    //get expiration time for timer
    getTime = async(req: Request, res: Response) => {
        try{
            const id = req.body.userId;
            const data = await this.otpService.getTime(id);
            res.status(200).json({time: data.expired_at, userId: data.user_id});
        }
        catch(err){
            console.log(err);
        }
    }
}