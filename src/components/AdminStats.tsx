import type {NewsItem} from '@/lib/types';

export default function AdminStats({items}:{items:NewsItem[]}) {
  return <div className="stats"><div className="stat"><b>{items.length}</b>Total News</div><div className="stat"><b>{new Set(items.map(x=>x.category)).size}</b>Categories</div><div className="stat"><b>{items.filter(x=>x.featured).length}</b>Featured</div><div className="stat"><b>{items.reduce((a,x)=>a+x.views,0)}</b>Total Views</div></div>;
}
