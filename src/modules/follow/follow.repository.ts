import { pool } from "../../config/db";
import { IViewFollowers } from "./follow.interface";

export class FollowRepository{
    async followUser(followerId: number, followeeId: string){
        try{
            const sql = "insert into follow(follower_id, followee_id) values (?,?)";
            const [result] = await pool.query(sql, [followerId, parseInt(followeeId)]);
            console.log("follow inserted");
        }
        catch(err){
            throw err;
        }
    }

    async unfollowUser(followerId: number, followeeId: string){
        try{
            const sql = "delete from follow where follower_id = ? and followee_id = ?;";
            const [result] = await pool.query(sql, [followerId, parseInt(followeeId)]);
            console.log("follow deleted");
        }
        catch(err){
            throw err;
        }
    }

    async getFollowers(userId: number, otherUserId: number){
        try{
            const sql = "select f.*, u.*, exists(select 1 from follow where followee_id = f.follower_id and follower_id = ?) as is_followed from follow f join users u on u.user_id = f.follower_id and f.followee_id = ?;"
            const [result] = await pool.query(sql, [userId, otherUserId]);
            const followers: IViewFollowers[] = (result as any).map((row: any) => ({
                followerId: row.follower_id,
                followeeId: row.followee_id,
                userId: row.user_id,
                username: row.username,
                email: row.email,
                fullName: row.full_name,
                profilePicPath: row.profile_picture_path,
                timezone: row.timezone,
                isFollowed: row.is_followed
            }));
            return followers;
        }
        catch(err){
            throw err;
        }
    }

    async getFollowings(userId: number, otherUserId: number){
        try{
            const sql = "select f.*, u.*, exists(select 1 from follow where followee_id = f.followee_id and follower_id = ?) as is_followed from follow f join users u on u.user_id = f.followee_id and f.follower_id = ?;"
            const [result] = await pool.query(sql, [userId, otherUserId]);
            const followings: IViewFollowers[] = (result as any).map((row: any) => ({
                followerId: row.follower_id,
                followeeId: row.followee_id,
                userId: row.user_id,
                username: row.username,
                email: row.email,
                fullName: row.full_name,
                profilePicPath: row.profile_picture_path,
                timezone: row.timezone,
                isFollowed: row.is_followed
            }));
            return followings;
        }
        catch(err){
            throw err;
        }
    }
}