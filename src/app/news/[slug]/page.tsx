import {notFound} from 'next/navigation';
import {getNews,getNewsBySlug} from '@/lib/news';
import NewsCard from '@/components/NewsCard';
import NewsArticle from '@/components/NewsArticle';
export const dynamic='force-dynamic';
export default async function Article({params}:{params:{slug:string}}){const item=await getNewsBySlug(params.slug);if(!item)notFound();const related=(await getNews(item.category)).filter(x=>x.id!==item.id).slice(0,3);return <><NewsArticle item={item}/>{related.length>0&&<section className="container"><h2 className="sectionTitle">Related News</h2><div className="grid">{related.map(x=><NewsCard key={x.id} item={x}/>)}</div></section>}</>;}
