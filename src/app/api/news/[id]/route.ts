import {NextResponse} from 'next/server';
import {deleteNews,updateNews} from '@/lib/news';
import {isAdmin} from '@/lib/auth';
export async function PUT(req:Request,{params}:{params:{id:string}}){if(!isAdmin())return NextResponse.json({success:false},{status:401});const b=await req.json();return NextResponse.json({success:true,data:await updateNews(Number(params.id),{title:b.title,slug:b.slug||'',excerpt:b.excerpt||'',content:b.content,category:b.category,author:b.author||'Dragon News Desk',image_url:b.image_url,featured:Boolean(b.featured)})});}
export async function DELETE(_:Request,{params}:{params:{id:string}}){if(!isAdmin())return NextResponse.json({success:false},{status:401});await deleteNews(Number(params.id));return NextResponse.json({success:true});}
