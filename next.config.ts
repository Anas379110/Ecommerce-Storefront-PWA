import type { NextConfig } from 'next';
import { fileURLToPath } from 'node:url';
const headers = [{key:'X-Content-Type-Options',value:'nosniff'},{key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},{key:'X-Frame-Options',value:'DENY'},{key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'}];
const config:NextConfig = { turbopack:{root:fileURLToPath(new URL('.',import.meta.url))}, output:'standalone', poweredByHeader:false, async headers(){return [{source:'/:path*',headers},{source:'/sw.js',headers:[{key:'Cache-Control',value:'no-cache, no-store, must-revalidate'}]}];} };
export default config;
