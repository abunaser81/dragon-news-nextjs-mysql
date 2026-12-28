import {NextResponse} from 'next/server';
import {createNews,getNews} from '@/lib/news';
import {isAdmin} from '@/lib/auth';
export const dynamic='force-dynamic';
export async function GET(req:Request){const u=new URL(req.url);return NextResponse.json({success:true,data:await getNews(u.searchParams.get('category')||undefined,u.searchParams.get('q')||undefined)});}
export async function POST(req:Request){if(!isAdmin())return NextResponse.json({success:false,message:'Unauthorized'},{status:401});const b=await req.json();if(!b.title||!b.content||!b.category)return NextResponse.json({success:false,message:'Title, content and category are required'},{status:400});return NextResponse.json({success:true,data:await createNews({title:b.title,slug:b.slug||'',excerpt:b.excerpt||'',content:b.content,category:b.category,author:b.author||'Dragon News Desk',image_url:b.image_url||'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80',featured:Boolean(b.featured)})},{status:201});}
