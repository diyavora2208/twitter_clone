import { Router } from "express";
import { IRoutes } from "../../common/interfaces/route.interface";
import { OtpController } from "./otp.controller";

export class OtpRoutes implements IRoutes{
    path = "/otp";
    router = Router();
    controller = new OtpController();

    constructor(){
        this.initializeRoutes();
    }

    private initializeRoutes() : void{
        this.router.get("/otpPage/:id", this.controller.otpPage);
        this.router.get("/generate/:id", this.controller.generateOtp);
        this.router.post("/verifyOtp", this.controller.verifyOtp);
        this.router.post("/getTime", this.controller.getTime);
    }
}