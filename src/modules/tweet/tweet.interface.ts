export interface ICreateTweet{
    userId: number;
    tweetContent: string | null;
    tweetImagePath: string | null;
    parentTweetId: number | null;
}

export interface IViewTweet{
    tweetId: number;
    userId: number;
    content: string;
    tweetImgPath: string;
    parentTweetId: number;
    createdAt: Date;
    username: string;
    email: string;
    fullName: string;
    profilePicPath: string;
    timezone: string;
    isLiked: boolean;
    isRetweeted: boolean;
    likesCounts: number;
    commentCounts: number;
    retweetCounts: number;
}

export interface IChildTweet{
    tweetId: number;
    userId: number;
    content: string | null;
    tweetImgPath: string | null;
    parentTweetId: number;
    qouteTweetId: number | null;
    createdAt: Date;
    updatedAt: Date;
    username: string;
    email: string;
    fullName: string;
    profilePicPath: string | null;
    isLiked: boolean;
    isRetweeted: boolean;
    likesCount: number;
    commentCount: number;
    retweetCount: number
}