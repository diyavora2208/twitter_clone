export interface ICreateUser{
    username: string;
    email: string;
    fullName: string;
    hashedPassword: string;
    dob: Date;
    timezone: string;
}

export interface IEditUser{
    userId: number;
    profilePic: string;
    coverPic: string;
    fullName: string;
    bio: string;
    dob: Date;
}

export interface IUserProfile{
    userId: number;
    username: string;
    email: string;
    fullName: string;
    dob: Date;
    profilePicPath: string;
    coverPicPath: string;
    bio: string;
    joinedAt: Date;
    timezone: string;
    isFollowed: boolean;
    followerCount: number;
    followingCount: number;
}