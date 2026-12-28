import type {Metadata} from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
export const metadata:Metadata={title:'Dragon News | Breaking News Bangladesh & World',description:'Dragon News full-stack Next.js TypeScript MySQL news portal with admin dashboard.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/><main>{children}</main><Footer/></body></html>;}
