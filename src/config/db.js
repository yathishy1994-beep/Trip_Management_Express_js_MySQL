import mysql from "mysql2/promise"
import dotenv from "dotenv"

dotenv.config()

const db = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',    
    database: process.env.DB_NAME || 'trip_management',
    waitForConnections :true,
    connectionLimit:10,
    queueLimit:0
});

console.log('Connected to MySQL database pool.');

export default db;
