import mysql from 'mysql2/promise';
import { RowDataPacket } from 'mysql2'; 

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'clothing_store',
    connectionLimit: 10,
    waitForConnections: true,
    queueLimit: 0
})


export async function getConnection(){
    try{
        const connection = await pool.getConnection();
        return connection;
    } catch (error) {
        console.error('Error getting database connection:', error);
        throw error;
    }
}


export async function query(sql:string,values?:any[]){
    const connection = await getConnection();
    try{
        const [results] = await connection.execute(sql, values);
        return results;
    } finally {
        connection.release();
    }
}


export async function queryRows<T extends RowDataPacket[]>(   // ← Add generic type
    sql: string, 
    values?: any[]
): Promise<T> {                                                // ← Return type
    const connection = await getConnection();
    try {
        const [rows] = await connection.execute<T>(sql, values);  // ← Type here
        return rows;
    } finally {
        connection.release();
    }
}

export default pool;