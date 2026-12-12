import {sendNotification} from 'web-push';
import {validPushEndpoint} from '../../../lib/push-policy';
export const runtime='nodejs';
const reply=(body:unknown,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
function config(){const {ENABLE_WEB_PUSH,VAPID_PUBLIC_KEY,VAPID_PRIVATE_KEY,VAPID_SUBJECT,STOREFRONT_PUSH_ORIGIN}=process.env;try{if(ENABLE_WEB_PUSH!=='true'||!VAPID_SUBJECT||!STOREFRONT_PUSH_ORIGIN||!VAPID_PUBLIC_KEY||!VAPID_PRIVATE_KEY)return null;const url=new URL(STOREFRONT_PUSH_ORIGIN);if(url.origin!==STOREFRONT_PUSH_ORIGIN||url.protocol!=='https:'||!/^([\w-]{87})$/.test(VAPID_PUBLIC_KEY)||!/^([\w-]{43})$/.test(VAPID_PRIVATE_KEY))return null;return {origin:url.origin,publicKey:VAPID_PUBLIC_KEY,privateKey:VAPID_PRIVATE_KEY,subject:VAPID_SUBJECT};}catch{return null;}}
export function GET(){const c=config();return reply(c?{enabled:true,key:c.publicKey}:{enabled:false});}
let windowStart=0;let sent=0;const used=new Set<string>();
export async function POST(req:Request){
 const c=config();if(!c)return reply({error:'Notifications disabled'},503);
 if(req.headers.get('origin')!==c.origin||req.headers.get('sec-fetch-site')!=='same-origin')return reply({error:'Request blocked'},403);
 if(!req.headers.get('content-type')?.startsWith('application/json'))return reply({error:'Expected JSON'},415);
 const reader=req.body?.getReader();if(!reader)return reply({error:'Invalid subscription'},400);let raw='';let bytes=0;const decoder=new TextDecoder();
 while(true){const chunk=await reader.read();if(chunk.done)break;bytes+=chunk.value.byteLength;if(bytes>4096){await reader.cancel();return reply({error:'Request too large'},413);}raw+=decoder.decode(chunk.value,{stream:true});}raw+=decoder.decode();
 let data;try{data=JSON.parse(raw);}catch{return reply({error:'Invalid subscription'},400);}
 const a=data?.subscription;if(!a||!validPushEndpoint(a.endpoint)||!/^B[A-Za-z0-9_-]{86}$/.test(a.keys?.p256dh??'')||!/^[A-Za-z0-9_-]{22}$/.test(a.keys?.auth??''))return reply({error:'Invalid subscription'},400);
 if(Date.now()-windowStart>=3_600_000){windowStart=Date.now();sent=0;used.clear();}if(sent>=12||used.has(a.endpoint))return reply({error:'Notification limit reached'},429);
 sent++;used.add(a.endpoint);
 try{const lang=data?.locale==='ar'?'ar':'en';await sendNotification({endpoint:a.endpoint,keys:{p256dh:a.keys.p256dh,auth:a.keys.auth}},JSON.stringify({locale:lang}),{vapidDetails:{subject:c.subject,publicKey:c.publicKey,privateKey:c.privateKey},TTL:60,timeout:4500});return reply({ok:true});}catch{return reply({error:'Could not send notification'},502);}
}
