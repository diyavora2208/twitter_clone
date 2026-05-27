import { IEditUser } from "./user.interface";
import { UserRepository } from "./user.repository";

export class UserService{
    userRepo = new UserRepository();

    findUserByEmail = async(email: string) => {
        const result = await this.userRepo.findUserByEmail(email);
        return result;
    } 

    updateTimezone = async(timezone: string, userId: number) => {
        try{
            await this.userRepo.updateTimezone(timezone, userId);
            return 1;
        }
        catch(err){
            throw err;
        }
    }

    editUser = async(data: IEditUser) => {
        const result = await this.userRepo.editUser(data);
        return result;
    }

    getUserDetails = async(id: number) => {
        const result = await this.userRepo.getUserDetails(id);
        return result;
    }

    getOtherUserDetails = async(userId: number, otherUserId: number) => {
        const result = await this.userRepo.getOtherUserDetails(userId, otherUserId);
        return result;
    }

    getAllUser = async(id: number, searchInput: string) => {
        const users = await this.userRepo.getAllUsers(id, searchInput);
        return users;
    }
}