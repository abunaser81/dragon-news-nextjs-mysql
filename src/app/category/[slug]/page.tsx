import {categories,getNews} from '@/lib/news';
import NewsCard from '@/components/NewsCard';
export const dynamic='force-dynamic';
export default async function Category({params}:{params:{slug:string}}){const name=categories.find(c=>c.toLowerCase()===params.slug.toLowerCase())||params.slug;const news=await getNews(name);return <section className="container"><h1 className="sectionTitle">{name} News</h1>{news.length?<div className="grid">{news.map(x=><NewsCard key={x.id} item={x}/>)}</div>:<p>No stories in this category yet.</p>}</section>;}
