import jwt from 'jsonwebtoken';
import { env } from '../config';

const SECRET = process.env.ACCESS_TOKEN || 'access_token_secret';
const REFRESH_SECRET = process.env.REFRESH_TOKEN || 'refresh_token_secret';

export const generateAccessToken = (payload: Object) : string =>{
    return jwt.sign(payload, SECRET, {expiresIn: '1m'});
}

export const verifyAccessToken = (token: string) => {
    return jwt.verify(token, SECRET);
}

export const generateRefreshToken = (payload: Object): string => {
    return jwt.sign(payload, REFRESH_SECRET, {expiresIn: '7d'});
}

export const verifyRefreshToken = (token: string) => {
    return jwt.verify(token, REFRESH_SECRET);
}