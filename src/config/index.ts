import dotenv from 'dotenv';
dotenv.config();

export const env = {
    //server 
    PORT: process.env.PORT || 8080,

    //database configuration
    DB_HOST: process.env.DB_HOST || 'localhost',
    DB_USER: process.env.DB_USER || 'root',
    DB_PASSWORD: process.env.DB_PASSWORD || 'Diya@123',
    DB_NAME: process.env.DB_NAME || 'twitter_db',

    //token secret
    ACCESS_TOKEN: process.env.ACCESS_TOKEN_SECRET || 'access_token_secret',
    REFRESH_TOKEN: process.env.REFRESH_TOKEN_SECRET || 'refresh_token_secret',
}