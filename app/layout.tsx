import type { Metadata, Viewport } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'AFTERVOLT — Unlock the Volt',description:'Discover three bold flavours and a different frequency. AFTERVOLT is an independent fictional energy drink design concept.',icons:{icon:'/assets/mark.svg'},openGraph:{title:'AFTERVOLT — Dark Frequency',description:'Three frequencies. One attitude.',type:'website'}};
export const viewport: Viewport = {themeColor:'#0b0d0a',width:'device-width',initialScale:1};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
