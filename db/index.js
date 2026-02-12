// const {Pool} = require('pg');
// conts {pool} = require('pg'); --- IGNORE ---
import { Pool } from 'pg';
import dotenv from "dotenv"
// require('dotenv').config(); --- IGNORE --- 
dotenv.config();
//
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});
// module.exports = { pool }; --- IGNORE ---
export default pool ;
