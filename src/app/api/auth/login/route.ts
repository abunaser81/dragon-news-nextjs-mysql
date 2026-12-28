import {NextResponse} from 'next/server';
import {adminPassword,adminToken} from '@/lib/auth';
export async function POST(req:Request){const {password}=await req.json();if(password!==adminPassword())return NextResponse.json({success:false,message:'Wrong password'},{status:401});const res=NextResponse.json({success:true});res.cookies.set('dragon_admin',adminToken(),{httpOnly:true,sameSite:'lax',path:'/',maxAge:60*60*24*7,secure:process.env.NODE_ENV==='production'});return res;}
export async function DELETE(){const res=NextResponse.json({success:true});res.cookies.set('dragon_admin','',{httpOnly:true,path:'/',maxAge:0});return res;}
