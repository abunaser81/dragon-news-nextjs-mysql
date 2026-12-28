import {getNews} from '@/lib/news';
import NewsCard from '@/components/NewsCard';
export const dynamic='force-dynamic';
export default async function Search({searchParams}:{searchParams:{q?:string}}){const q=searchParams.q||'';const news=await getNews(undefined,q);return <section className="container"><h1 className="sectionTitle">Search: {q}</h1><p>{news.length} result(s) found</p><div className="grid">{news.map(x=><NewsCard key={x.id} item={x}/>)}</div></section>;}
