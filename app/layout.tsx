import type { Metadata } from 'next';
import './shop.css';
const title='Form & Field | Storefront';
const description='Browse a sample catalog in Arabic or English, with offline browsing and a bag saved on your device. No orders or payments.';
const primary='https://storefront-pwa.onrender.com/';
const image={url:'/share.png',width:1200,height:630,alt:'Form & Field bilingual sample storefront'};
export const metadata:Metadata={metadataBase:new URL(primary),title,description,alternates:{canonical:primary},manifest:'/manifest.webmanifest',icons:{icon:'/icons/icon-192.png'},openGraph:{type:'website',title,description,url:primary,images:[image]},twitter:{card:'summary_large_image',title,description,images:[image]}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" dir="ltr"><body>{children}</body></html>}
