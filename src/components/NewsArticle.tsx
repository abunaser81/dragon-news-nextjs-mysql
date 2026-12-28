import type {NewsItem} from '@/lib/types';

export default function NewsArticle({item}:{item:NewsItem}) {
  return <article className="article"><span className="badge">{item.category}</span><h1>{item.title}</h1><p><b>{item.author}</b> • {new Date(item.published_at).toLocaleString('en-GB')} • 👁 {item.views}</p><img src={item.image_url} alt={item.title}/><p><b>{item.excerpt}</b></p><p>{item.content}</p></article>;
}
