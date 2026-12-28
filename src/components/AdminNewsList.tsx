import type {NewsItem} from '@/lib/types';

export default function AdminNewsList({items,onEdit,onRemove}:{items:NewsItem[];onEdit:(item:NewsItem)=>void;onRemove:(id:number)=>void}) {
  return <section className="panel"><h2>All News</h2>{items.map(x=><div className="tableRow" key={x.id}><div><b>{x.title}</b><br/><small>{x.category} • {new Date(x.published_at).toLocaleDateString('en-GB')}</small></div><button className="smallBtn" onClick={()=>onEdit(x)}>Edit</button><button className="smallBtn danger" onClick={()=>onRemove(x.id)}>Delete</button></div>)}</section>;
}
