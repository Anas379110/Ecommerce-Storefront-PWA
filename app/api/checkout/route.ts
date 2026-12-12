import Stripe from 'stripe';
import {parseCheckout,testKey} from '../../../lib/checkout';
export const runtime='nodejs';
const reply=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(req:Request){
 const k=process.env.STRIPE_TEST_SECRET_KEY;const origin=process.env.STOREFRONT_TEST_ORIGIN;
 if(process.env.ENABLE_STRIPE_TEST!=='true'||!testKey(k)||!origin)return reply({error:'Checkout disabled'},503);
 let configured:URL;try{configured=new URL(origin);}catch{return reply({error:'Checkout disabled'},503);}
 if(configured.origin!==origin||configured.protocol!=='https:'||req.headers.get('origin')!==origin||req.headers.get('sec-fetch-site')!=='same-origin')return reply({error:'Request blocked'},403);
 if(!req.headers.get('content-type')?.startsWith('application/json'))return reply({error:'Expected JSON'},415);
 const reader=req.body?.getReader();if(!reader)return reply({error:'Invalid cart'},400);let raw='';let bytes=0;const decoder=new TextDecoder();
 while(true){const chunk=await reader.read();if(chunk.done)break;bytes+=chunk.value.byteLength;if(bytes>4096){await reader.cancel();return reply({error:'Cart too large'},413);}raw+=decoder.decode(chunk.value,{stream:true});}raw+=decoder.decode();
 let lines;try{lines=parseCheckout(JSON.parse(raw));}catch{}if(!lines)return reply({error:'Invalid cart'},400);
 try{
 const s=new Stripe(k!,{maxNetworkRetries:0,timeout:7000});
 const router=await s.checkout.sessions.create({mode:'payment',line_items:lines,success_url:`${origin}/?checkout=returned`,cancel_url:`${origin}/?checkout=cancelled`});
 if(router.livemode||!router.url||new URL(router.url).origin!=='https://checkout.stripe.com')return reply({error:'Checkout unavailable'},502);
 return reply({url:router.url});
 }catch{return reply({error:'Checkout unavailable'},502);}
}
