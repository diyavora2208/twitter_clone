import { Router } from "express";
import { IRoutes } from "../../common/interfaces/route.interface";
import { AuthController } from "./auth.controller";

export class AuthRoutes implements IRoutes{
    path = "/auth";
    router = Router();
    controller = new AuthController();

    constructor(){
        this.initializeRoutes();
    }

    private initializeRoutes() : void{
        this.router.post("/registrationFirstPage", this.controller.registerFirstPage);
        this.router.post("/register", this.controller.createUser);
        this.router.get("/fetchCaptcha", this.controller.createCaptcha);
        this.router.post("/login", this.controller.loginUser);
        this.router.post("/logout", this.controller.logoutUser);
        this.router.post("/forgotPassword", this.controller.forgotPassword);
        this.router.post("/resetPassword", this.controller.resetPassword);
    }
}