import { FollowRepository } from "./follow.repository";

export class FollowService{

    private followRepo = new FollowRepository();

    async followUser(followerId: number, followeeId: string){
        try{
            await this.followRepo.followUser(followerId, followeeId);
        }
        catch(err){
            throw err;
        }
    }

    async unfollowUser(followerId: number, followeeId: string){
        try{
            await this.followRepo.unfollowUser(followerId, followeeId);
        }
        catch(err){
            throw err;
        }
    }

    async getFollowers(userId: number, otherUserId: number){
        try{
            const followers = await this.followRepo.getFollowers(userId, otherUserId);
            return followers;
        }
        catch(err){
            throw err;
        }
    }

    async getFollowings(userId: number, otherUserId: number){
        try{
            const followings = await this.followRepo.getFollowings(userId, otherUserId);
            return followings;
        }
        catch(err){
            throw err;
        }
    }
}