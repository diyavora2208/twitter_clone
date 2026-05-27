import {env} from './index';
import mysql, {Pool} from 'mysql2/promise';

export const pool: Pool = mysql.createPool({
    host: env.DB_HOST,
    user: env.DB_USER,
    password: env.DB_PASSWORD,
    database: env.DB_NAME,
    waitForConnections: false,
    queueLimit: 0,
    connectionLimit: 10,
    timezone: "Z"
});