import {getNews} from '@/lib/news';
import NewsCard from '@/components/NewsCard';
import HomeHighlights from '@/components/HomeHighlights';
export const dynamic='force-dynamic';
export default async function Home(){const news=await getNews();const lead=news.find(x=>x.featured)||news[0];const rest=news.filter(x=>x.id!==lead?.id);return <><div className="ticker"><div className="container"><b>BREAKING:</b> {news.slice(0,3).map(x=>x.title).join('  •  ')}</div></div>{lead&&<HomeHighlights lead={lead} stories={rest}/>}<section className="container"><h2 className="sectionTitle">Latest News</h2><div className="grid">{rest.map(x=><NewsCard key={x.id} item={x}/>)}</div></section></>;}
