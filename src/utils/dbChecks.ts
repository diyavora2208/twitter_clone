import {pool} from '../config/db';

export async function checkDbConnection(): Promise<void> {
    try{
        const connection = await pool.getConnection();
        await connection.ping();
        console.log("database connected");
        connection.release();
    }
    catch(err){
        console.log(err);
        process.exit();
    }
}