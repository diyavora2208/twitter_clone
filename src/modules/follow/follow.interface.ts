export interface IViewFollowers{
    followerId: number;
    followeeId: number;
    userId: number;
    username: string;
    email: string;
    fullName: string;
    profilePicPath: string;
    timezone: string;
    isFollowed: boolean;
}