import Link from 'next/link';
import type {NewsItem} from '@/lib/types';

export default function HomeHighlights({lead,stories}:{lead:NewsItem;stories:NewsItem[]}) {
  return <section className="container hero"><article className="heroMain"><img src={lead.image_url} alt={lead.title}/><div className="heroText"><span className="badge">{lead.category}</span><h1><Link href={`/news/${lead.slug}`}>{lead.title}</Link></h1><p>{lead.excerpt}</p><small>{lead.author}</small></div></article><aside className="side"><h2 className="sectionTitle">Top Stories</h2>{stories.slice(0,4).map(x=><div className="sideItem" key={x.id}><span className="badge">{x.category}</span><h3><Link href={`/news/${x.slug}`}>{x.title}</Link></h3><small>{new Date(x.published_at).toLocaleString('en-GB')}</small></div>)}</aside></section>;
}
