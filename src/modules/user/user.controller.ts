import { Request, Response } from "express";
import { UserService } from "./user.service";
import { IEditUser } from "./user.interface";
import { IUserProfile } from "./user.interface";
import { TweetService } from "../tweet/tweet.service";
import { FollowService } from "../follow/follow.service";

export class UserController{

    private userService = new UserService();
    private tweetService = new TweetService();
    private followService = new FollowService();

    registerPage = async(req: Request, res: Response) => {
        try{
            res.status(200).render("registrationFirstPage");
        }
        catch(err){
            console.log("registerPage: ", err);
            res.status(500).json({success: false, message: "Error rendering page"});
        }
    }

    registerSecondPage = (req: Request, res: Response) => {
        try{
            res.status(200).render("registrationSecondPage");
        }
        catch(err){
            console.log("registerSecondPage: ", err);
            res.status(500).json({success: false, message: "Error rendering page"});
        }
    }

    loginPage = (req: Request, res: Response) => {
        try{
            res.status(200).render("loginPage");
        }
        catch(err){
            console.log("loginPage: ", err);
            res.status(500).json({success: false, message: "Error rendering page"});
        }
    }

    dashboardPage = (req: Request, res: Response) => {
        try{
            res.status(200).render("dashboard");
        }
        catch(err){
            console.log("dashboardPage: ", err);
            res.status(500).json({success: false, message: "Error rendering page"});
        }
    }

    forgotPasswordPage = (req: Request, res: Response) => {
        try{
            res.status(200).render("forgotPasswordPage");
        }
        catch(err){
            console.log("forgotPasswordPage: ", err);
            res.status(500).json({success: false, message: "Error rendering page"});
        }
    }

    gmailPage = (req: Request, res: Response) => {
        try{
            const otp = req.query.otp;
            const username = req.query.username;
            res.status(200).render("gmailPage", {otp: otp, username: username});
        }
        catch(err){
            console.log("otpPage: ", err);
            res.status(500).json({success: false, message: "Error rendering page"});
        }
    }

    resetPasswordPage = (req: Request, res: Response) => {
        try{
            const userId = req.params.id;
            res.status(200).render("resetPasswordPage", {id: userId});
        }
        catch(err){
            console.log("resetPassword: ", err);
            res.status(500).json({success: false, message: "Error rendering page"});
        }
    }

    homeFeedPage = async(req: Request, res: Response) => {
        try{
            const userId = (req.user as any).id;
            const tweets = await this.tweetService.getFeedTweets(userId);
            res.status(200).render("homeFeed", {tweets: tweets, userId: userId});
        }   
        catch(err){
            res.status(500).json({success: false, message: "Error rendering page"});
        }
    }
    
    profilePage = async(req: Request, res: Response) => {
        try{
            const user: any = req.user;
            const [userData]: any = await this.userService.getUserDetails(user.id);
            const formData: IUserProfile = {
                userId: userData.user_id,
                username: userData.username,
                email: userData.email,
                fullName: userData.full_name,
                dob: userData.dob,
                profilePicPath: userData.profile_picture_path,
                coverPicPath: userData.cover_picture_path,
                bio: userData.bio,
                joinedAt: userData.joined_at,
                timezone: userData.timezone,
                isFollowed: userData.is_followed,
                followerCount: userData.follower_count,
                followingCount: userData.following_count
            };
            res.status(200).render("profilePage", {formData: formData});
        }
        catch(err){
            res.status(500).json({success: false, message: "Error rendering page"});
        }
    }

    retweetPage = async(req: Request, res: Response) => {
        try{
            const userId = (req.user as any).id;
            const [userData]: any = await this.userService.getUserDetails(userId);
            const formData: IUserProfile = {
                userId: userData.user_id,
                username: userData.username,
                email: userData.email,
                fullName: userData.full_name,
                dob: userData.dob,
                profilePicPath: userData.profile_picture_path,
                coverPicPath: userData.cover_picture_path,
                bio: userData.bio,
                timezone: userData.timezone,
                joinedAt: userData.joined_at,
                isFollowed: userData.is_followed,
                followerCount: userData.follower_count,
                followingCount: userData.following_count
            };
            const retweets = await this.tweetService.getRetweets(userId);
            res.status(200).render("helper/retweetPage", {tweets: retweets, formData: formData});
        }
        catch(err){
            console.log(err);
            res.status(500).json({success: false, message: "Error rendering page"});
        }
    }

    repliesPage = async(req: Request, res: Response) => {
        try{
            const userId = (req.user as any).id;
            const [userData]: any = await this.userService.getUserDetails(userId);
            const formData: IUserProfile = {
                userId: userData.user_id,
                username: userData.username,
                email: userData.email,
                fullName: userData.full_name,
                dob: userData.dob,
                profilePicPath: userData.profile_picture_path,
                coverPicPath: userData.cover_picture_path,
                bio: userData.bio,
                timezone: userData.timezone,
                joinedAt: userData.joined_at,
                isFollowed: userData.is_followed,
                followerCount: userData.follower_count,
                followingCount: userData.following_count
            };
            const replies = await this.tweetService.getReplies(userId);
            res.status(200).render("helper/replyPage", {tweets: replies, formData: formData});
        }
        catch(err){
            console.log(err);
            res.status(500).json({success: false, message: "error rendering page"});
        }
    }

    editProfile = async(req: Request, res: Response) => {
        try{
            const user: any = req.user;
            const id = user.id;
            let coverPicture, profilePicture;
            if((req.files as any)?.coverPicture && (req.files as any)?.coverPicture[0].filename){
                coverPicture = (req.files as any)?.coverPicture[0].filename;
            }
            if((req.files as any)?.profilePicture && (req.files as any)?.profilePicture[0].filename){
                profilePicture = (req.files as any)?.profilePicture[0].filename;
            }
            const name = req.body.name;
            const bio = req.body.bio;
            const dob = req.body.dob;

            const row = await this.userService.findUserByEmail(user.email);
            console.log("User details: ", row);

            const data: IEditUser = {
                userId : id,
                coverPic : coverPicture || row[0].cover_picture_path,
                profilePic : profilePicture || row[0].profile_picture_path,
                fullName : name,
                bio : bio,
                dob : new Date(dob)
            }

            const result = await this.userService.editUser(data);
            
            if(result === 1){
                res.status(200).redirect("/api/user/profile");
            }
        }
        catch(err){
            console.log(err);
            req.flash("error", "Error updating details");
            res.status(500).redirect("/api/user/profile");
        }
    }

    getAllUsers = async(req: Request, res: Response) => {
        try{
            const userId = (req.user as any).id;
            const searchFor = req.query.searchFor;
            let searchInput: string = "";
            if(searchFor == "" || searchFor == undefined){
                searchInput = ""
            }
            else{
                if(typeof searchFor == "string"){
                    searchInput = searchFor;
                }
            }
            const users = await this.userService.getAllUser(parseInt(userId), searchInput);
            res.status(200).json({users: users, userId: userId});
        }
        catch(err){
            console.log(err);
            req.flash("error", "Error updating details");
            res.status(500).redirect("/api/user/profile");
        }
    }

    getOtherUser = async(req: Request, res: Response) => {
        try{
            const otherUserId: any = req.params.id;
            const userId = (req.user as any).id;
            const [userData]: any = await this.userService.getOtherUserDetails(userId, otherUserId);
            const formData: IUserProfile = {
                userId: userData.user_id,
                username: userData.username,
                email: userData.email,
                fullName: userData.full_name,
                dob: userData.dob,
                profilePicPath: userData.profile_picture_path,
                coverPicPath: userData.cover_picture_path,
                bio: userData.bio,
                timezone: userData.timezone,
                joinedAt: userData.joined_at,
                isFollowed: userData.is_followed,
                followerCount: userData.follower_count,
                followingCount: userData.following_count
            };
            console.log("getOtherUser: ",formData);
            res.status(200).render("otherUser", {formData});
        }
        catch(err){
            console.log(err);
            res.status(500).json({success: false, message: "Internal server error"});
        }
    }

    otherRepliesPage = async(req: Request, res: Response) => {
        try{
            const otherUserId: any = req.params.otherUserId;
            const userId = (req.user as any).id;
            const [userData]: any = await this.userService.getOtherUserDetails(userId, otherUserId);
            const replies = await this.tweetService.getOtherReplies(userId, otherUserId);
            const formData: IUserProfile = {
                userId: userData.user_id,
                username: userData.username,
                email: userData.email,
                fullName: userData.full_name,
                dob: userData.dob,
                profilePicPath: userData.profile_picture_path,
                coverPicPath: userData.cover_picture_path,
                bio: userData.bio,
                timezone: userData.timezone,
                joinedAt: userData.joined_at,
                isFollowed: userData.is_followed,
                followerCount: userData.follower_count,
                followingCount: userData.following_count
            };
            console.log("getOtherUser: ",formData);
            res.status(200).render("helper/otherReplyPage", {formData: formData, tweets: replies});
        }
        catch(err){
            console.log(err);
            res.status(500).json({success: false, message: "Internal server error"});
        }
    }

    otherRetweetPage = async(req: Request, res: Response) => {
        try{
            const otherUserId: any = req.params.otherUserId;
            const userId = (req.user as any).id;
            const [userData]: any = await this.userService.getOtherUserDetails(userId, otherUserId);
            const retweets = await this.tweetService.getOtherRetweets(userId, otherUserId);
            const formData: IUserProfile = {
                userId: userData.user_id,
                username: userData.username,
                email: userData.email,
                fullName: userData.full_name,
                dob: userData.dob,
                profilePicPath: userData.profile_picture_path,
                coverPicPath: userData.cover_picture_path,
                bio: userData.bio,
                timezone: userData.timezone,
                joinedAt: userData.joined_at,
                isFollowed: userData.is_followed,
                followerCount: userData.follower_count,
                followingCount: userData.following_count
            };
            console.log("getOtherUser: ",formData);
            res.status(200).render("helper/otherRetweetPage", {formData: formData, tweets: retweets});
        }
        catch(err){
            console.log(err);
            res.status(500).json({success: false, message: "Internal server error"});
        }
    }

    getFollowers = async(req: Request, res: Response) => {
        try{
            const userId = (req.user as any).id;
            const otherId = req.params.otherUserId;
            let otherUserId: number = 0;
            if(typeof otherId == "string"){
                otherUserId = parseInt(otherId);
            }
            const followers = await this.followService.getFollowers(userId, otherUserId);
            console.log("controller", followers);
            res.status(200).render("viewFollowers", {followers: followers, userId: userId});
        }
        catch(err){
            console.log(err);
            res.status(500).json({success: false, message: "Internal server error"});
        }
    }

    getFollowings = async(req: Request, res: Response) => {
        try{
            const userId = (req.user as any).id;
            const otherId = req.params.otherUserId;
            let otherUserId: number = 0;
            if(typeof otherId == "string"){
                otherUserId = parseInt(otherId);
            }
            const followings = await this.followService.getFollowings(userId, otherUserId);
            console.log("controller", followings);
            res.status(200).render("viewFollowings", {followers: followings, userId: userId});
        }
        catch(err){
            console.log(err);
            res.status(500).json({success: false, message: "Internal server error"});
        }
    }

    getOtherFollowers = async(req: Request, res: Response) => {
        try{
            const userId = (req.user as any).id;
            const otherId = req.params.otherUserId;
            console.log(otherId);
            let otherUserId: number = 0;
            if(typeof otherId == "string"){
                otherUserId = parseInt(otherId);
            }
            const followers = await this.followService.getFollowers(userId, otherUserId);
            console.log("controller", followers);
            res.status(200).render("viewOtherFollowers", {followers: followers, userId: userId, otherUserId: otherId});
        }
        catch(err){
            console.log(err);
            res.status(500).json({success: false, message: "Internal server error"});
        }
    }

    getOtherFollowing = async(req: Request, res: Response) => {
        try{
            const userId = (req.user as any).id;
            const otherId = req.params.otherUserId;
            let otherUserId: number = 0;
            if(typeof otherId == "string"){
                otherUserId = parseInt(otherId);
            }
            const followings = await this.followService.getFollowings(userId, otherUserId);
            console.log("controller", followings);
            res.status(200).render("viewOtherFollowing", {followers: followings, userId: userId, otherUserId: otherId});
        }
        catch(err){
            console.log(err);
            res.status(500).json({success: false, message: "Internal server error"});
        }
    }
}