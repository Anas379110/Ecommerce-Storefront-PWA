import { items } from './catalog.ts';
export function parseCheckout(value:unknown){
 if(!value||typeof value!=='object')return null;
 const lines=(value as {lines?:unknown}).lines;if(!Array.isArray(lines)||!lines.length||lines.length>12)return null;
 const ids=new Set<string>();const result=[];
 for(const line of lines){if(!line||typeof line!=='object'||typeof line.id!=='string'||ids.has(line.id)||!Number.isInteger(line.quantity)||line.quantity<1||line.quantity>9)return null;
 const product=items.find(p=>p[0]===line.id);if(!product)return null;ids.add(line.id);
 result.push({quantity:line.quantity,price_data:{currency:'usd',unit_amount:product[4],product_data:{name:product[2]}}});}
 return result;
}
export function testKey(key:string|undefined){return /^sk_test_[A-Za-z0-9]{10,}$/.test(key??'');}
