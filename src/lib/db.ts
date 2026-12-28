import mysql from 'mysql2/promise';
let pool:mysql.Pool|null=null;
export function getPool(){const url=process.env.DATABASE_URL;if(!url)return null;if(!pool){const ssl=url.includes('ssl=')||url.includes('tidb')||url.includes('aiven')?{rejectUnauthorized:false}:undefined;pool=mysql.createPool({uri:url.replace(/\?ssl=.*$/,''),ssl,connectionLimit:5,waitForConnections:true});}return pool;}
export async function query<T=any>(sql:string,params:any[]=[]):Promise<T[]|null>{const p=getPool();if(!p)return null;const [rows]=await p.execute(sql,params);return rows as T[];}
