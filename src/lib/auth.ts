import {createHash} from 'crypto';
import {cookies} from 'next/headers';
export const adminPassword=()=>process.env.ADMIN_PASSWORD||'admin123';
export const adminToken=()=>createHash('sha256').update(adminPassword()+(process.env.ADMIN_SECRET||'dragon-news-secret')).digest('hex');
export function isAdmin(){return cookies().get('dragon_admin')?.value===adminToken();}
