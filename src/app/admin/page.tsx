import {isAdmin} from '@/lib/auth';
import {getNews} from '@/lib/news';
import AdminDashboard from '@/components/AdminDashboard';
import AdminLogin from '@/components/AdminLogin';
export const dynamic='force-dynamic';
export default async function Admin(){if(!isAdmin())return <AdminLogin/>;return <AdminDashboard initial={await getNews()}/>;}
