import Link from 'next/link';
import type {NewsItem} from '@/lib/types';
export default function NewsCard({item}:{item:NewsItem}){return <article className="card"><Link href={`/news/${item.slug}`}><img src={item.image_url} alt={item.title}/></Link><div className="cardBody"><span className="badge">{item.category}</span><h3><Link href={`/news/${item.slug}`}>{item.title}</Link></h3><p>{item.excerpt}</p><small>{item.author} • {new Date(item.published_at).toLocaleDateString('en-GB')} • 👁 {item.views}</small></div></article>;}
