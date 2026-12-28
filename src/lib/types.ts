export type NewsItem={id:number;title:string;slug:string;excerpt:string;content:string;category:string;author:string;image_url:string;featured:boolean;views:number;published_at:string};
export type NewsInput=Omit<NewsItem,'id'|'views'|'published_at'>;
