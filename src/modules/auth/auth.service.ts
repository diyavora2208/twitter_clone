import bcrypt from 'bcrypt';
import svgCaptcha from "svg-captcha";
import { UserRepository } from '../user/user.repository';
import { ICreateUser } from '../user/user.interface';
import { AuthRepository } from './auth.repository';

export class AuthService{
    private userRepo = new UserRepository();
    private authRepo = new AuthRepository();

    //generate hashed password
    async generateHashPassword(password: string){
        const hashed = bcrypt.hashSync(password, 10);
        return hashed;
    }

    //match hashed password
    async matchHashedPassword(plainText: string, hashed: string){
        try{
            const result = bcrypt.compareSync(plainText, hashed);
            if(!result){
                throw new Error("Password is incorrect");
            }
            else{
                return result;
            }
        }
        catch(err){
            throw err;
        }
    }

    async createUser(data: any){
        try{
            //calling service hashpassword 
            const hashed = await this.generateHashPassword(data.password);

            //mapping user to createuserinterface
            const user: ICreateUser = {
                username: data.username,
                email: data.email,
                fullName: data.fullName,
                hashedPassword: hashed,
                dob: data.dob,
                timezone: data.timezone
            }
            //inserting user to database
            const result = await this.userRepo.createUser(user);
            return result;
        }
        catch(err){
            console.log("createUserService: ", err);
            throw err;
        }
    }

    async validateUser(data: any){
        try{
            const [result] = await this.userRepo.findUserByAccount(data.account);
            if(!result){
                throw new Error("Username doesn't exist");
            }
                       
            return result;
        }
        catch(err){
            console.log("loginUserService: ", err);
            throw err;
        }
    }

    async manageRefreshToken(refreshToken: string){
        try{
            const hashed_token = await this.generateHashPassword(refreshToken);
            await this.authRepo.deleteRefreshToken(refreshToken);
            const rows = await this.authRepo.storeRefreshToken(refreshToken, hashed_token);
            return rows;
        }
        catch(err){
            console.log("manageRefreshService: ", err);
            throw err;
        }
    }

    async validateRefreshToken(refreshToken: string, userId: number){
        try{
            const token: any = await this.authRepo.getRefreshToken(userId);
            const isMatch = bcrypt.compareSync(refreshToken, token[0].hashed_token);
            return isMatch;
        }
        catch(err){
            throw err;
        }
    }

    async deleteRefreshToken(refreshToken: string){
        try{
            await this.authRepo.deleteRefreshToken(refreshToken);
        }
        catch(err){
            throw err;
        }
    }

    //verifying user and checking old and new password
    async verifyUser(data: any){
        try{
            const result = await this.userRepo.findUserById(data.userId);
            
            const hashed = await this.authRepo.checkPassword(data);
            const isMatch = bcrypt.compareSync(data.password, hashed);
            return isMatch;
        }
        catch(err){
            throw err;
        }
    }

    //updating password
    async updatePassword(data: any){
        try{
            const hashed = await this.generateHashPassword(data.password);
            await this.authRepo.updatePassword({hashedPassword: hashed, userId: data.userId});
        }
        catch(err){
            throw err;
        }
    }

    //create captcha
    async createCaptcha(){
        try{
            const customText = "abcdefghijklmnopqrstuvwxyz0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

            const captcha = svgCaptcha.create({
                size: 4,
                noise: 3,
                color: true, 
                charPreset: customText
            });
            const captcha_word = captcha.text;
            const exp_time = new Date(Date.now() + (30 * 1000));
            // const sql = "insert into captcha (exp_time, captcha_word) values (?, ?)";

            // const [rows] = await pool.query(sql, [exp_time, captcha_word]);
            // const captcha_id = (rows as any).insertId;
            return {captcha: captcha.data, captchaText: captcha.text, expTime: exp_time};
        }
        catch(err){
            console.log(err);
        }
    }
}