import { pool } from "../../config/db";
import { ICreateUser, IEditUser } from "./user.interface";

export class UserRepository{
    async createUser(user: ICreateUser){
        try{
            const sql = "insert into users(username, email, full_name, hashed_password, dob, timezone) values (?)";
            const userData = [user.username, user.email, user.fullName, user.hashedPassword, user.dob, user.timezone];

            const [rows] = await pool.query(sql, [userData]);
            return (rows as any).insertId;
        }
        catch(err){
            console.log("createUserRepo: ", err);
            throw err;
        }
    }

    async updateTimezone(timezone: string, userId: number){
        try{
            const sql = "update users set timezone = ? where user_id = ?";
            const result = await pool.query(sql, [timezone, userId]);
            console.log("timezone updated");
            return 1;
        }
        catch(err){
            throw err;
        }
    }

    async findUserByEmail(email: string){
        try{
            const sql = "select * from users where email = ?";
            const [result]: any = await pool.query(sql, email);
            return result;
        }
        catch(err){
            console.log(err);
            throw err;
        }
    }

    async findUserByUsername(username: string){
        try{
            const sql = "select * from users where username = ?";
            const [result]: any = await pool.query(sql, username);
            return result;
        }
        catch(err){
            console.log(err);
            throw err;
        }
    }

    async findUserByAccount(account: string){
        try{
            const sql = "select * from users where ? in (username, email, contact)";
            const [result]: any = await pool.query(sql, [account]);
            return result;
        }
        catch(err){
            console.log(err);
            throw err;
        }
    }

    async findUserById(id: string){
        try{
            const sql = "select * from users where user_id = ?";
            const [result]: any = await pool.query(sql, id);
            return result;
        }
        catch(err){
            throw err;
        }
    }

    async editUser(data: IEditUser){
        try{
            const sql = "update users set profile_picture_path = ? , cover_picture_path = ?, full_name = ?, bio = ?, dob = ? where user_id = ?";
            const [result]: any = await pool.query(sql, [data.profilePic, data.coverPic, data.fullName, data.bio, data.dob, data.userId]);
            return result.changedRows;
        }
        catch(err){
            throw err;
        }
    }

    async getUserDetails(id: number){
        try{
            const sql = "select u.*, (case when f.follower_id is not null then 1 else 0 end) as is_followed ,(select count(*) from follow where followee_id = ?) as follower_count, (select count(*) from follow where follower_id = ?) as following_count from users u left join follow f on f.followee_id = u.user_id and f.follower_id = ? where u.user_id = ?;";
            const [result] = await pool.query(sql, [id, id, id, id]);
            return result;
        }
        catch(err){
            throw err;
        }
    }

    async getOtherUserDetails(userId: number, otherUserId: number){
        try{
            if(typeof otherUserId == "string"){
                otherUserId = parseInt(otherUserId);
            }
            const sql = "select u.*, (case when f.follower_id is not null then 1 else 0 end) as is_followed ,(select count(*) from follow where followee_id = ?) as follower_count, (select count(*) from follow where follower_id = ?) as following_count from users u left join follow f on f.followee_id = u.user_id and f.follower_id = ? where u.user_id = ?;";
            const [result] = await pool.query(sql, [otherUserId, otherUserId, userId, otherUserId]);
            return result;
        }
        catch(err){
            throw err;
        }
    }

    async getAllUsers(id: number, searchInput: string){
        try{
            console.log(searchInput);
            const sql = `select u.*, (case when f.follower_id is not null then 1 else 0 end) as is_followed from users u left join follow f on u.user_id = f.followee_id and f.follower_id = ? and u.user_id <> ? where u.username like "%${searchInput}%" or u.full_name like "%${searchInput}%"`;
            const [users] = await pool.query(sql, [id, id]);
            return users;
        }
        catch(err){
            throw err;
        }
    }
}