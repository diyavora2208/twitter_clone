export interface ICreateOtp{
    userId: number;
    hashedOtp: string;
    expiresAt: Date;
}