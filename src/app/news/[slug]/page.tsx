import {notFound} from 'next/navigation';
import {getNews,getNewsBySlug} from '@/lib/news';
import NewsCard from '@/components/NewsCard';
export const dynamic='force-dynamic';
export default async function Article({params}:{params:{slug:string}}){const item=await getNewsBySlug(params.slug);if(!item)notFound();const related=(await getNews(item.category)).filter(x=>x.id!==item.id).slice(0,3);return <><article className="article"><span className="badge">{item.category}</span><h1>{item.title}</h1><p><b>{item.author}</b> • {new Date(item.published_at).toLocaleString('en-GB')} • 👁 {item.views}</p><img src={item.image_url} alt={item.title}/><p><b>{item.excerpt}</b></p><p>{item.content}</p></article>{related.length>0&&<section className="container"><h2 className="sectionTitle">Related News</h2><div className="grid">{related.map(x=><NewsCard key={x.id} item={x}/>)}</div></section>}</>;}
