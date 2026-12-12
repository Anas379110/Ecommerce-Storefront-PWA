import type { Metadata } from 'next';
import './shop.css';
export const metadata:Metadata={title:'Form & Field | Storefront',description:'Browse and filter a bilingual catalog of everyday objects.',manifest:'/manifest.webmanifest',icons:{icon:'/icons/icon-192.png'}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" dir="ltr"><body>{children}</body></html>}
