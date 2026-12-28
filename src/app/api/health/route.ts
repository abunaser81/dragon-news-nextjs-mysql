import {NextResponse} from 'next/server';
import {query} from '@/lib/db';
export const dynamic='force-dynamic';
export async function GET(){let database='demo-seed';if(process.env.DATABASE_URL){try{await query('SELECT 1');database='mysql-connected';}catch{database='mysql-error';}}return NextResponse.json({success:true,service:'Dragon News API',database,time:new Date().toISOString()});}
