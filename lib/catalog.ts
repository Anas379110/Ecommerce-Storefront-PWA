export const categories = ['desk','carry','home'] as const;
export type Category = typeof categories[number];
export type Locale = 'en'|'ar';
export const items = [
 ['lamp','desk','Arc lamp','مصباح قوسي',4800,'#c88762'],['tray','desk','Studio tray','صينية المكتب',2200,'#c2a375'],['notebook','desk','Grid notebook','دفتر مربعات',1400,'#a5aa91'],['stand','desk','Laptop stand','حامل حاسوب',3800,'#c1c0b7'],
 ['tote','carry','Canvas tote','حقيبة قماش',2600,'#b8a56f'],['case','carry','Zip case','حافظة بسحّاب',1800,'#7e9b94'],['bottle','carry','Steel bottle','قارورة فولاذية',2900,'#ac7a68'],['pack','carry','Day pack','حقيبة ظهر',6400,'#858ea3'],
 ['vase','home','Stoneware vase','مزهرية خزفية',3400,'#c78574'],['cup','home','Ceramic cup','كوب خزفي',1600,'#b5a587'],['throw','home','Woven throw','غطاء منسوج',5800,'#a9ac80'],['bowl','home','Low bowl','وعاء منخفض',3200,'#a3b7ac'],
] as const satisfies readonly [string,Category,string,string,number,string][];
export type Product = typeof items[number];
export const money=(n:number,lang:Locale)=>new Intl.NumberFormat(lang==='ar'?'ar':'en-US',{style:'currency',currency:'USD'}).format(n/100);
export const pageSize=6;
export function readCatalog(input:{q?:string;category?:string;cursor?:string}){
 const query=(input.q??'').normalize('NFKC').trim().toLocaleLowerCase().slice(0,80);
 const category=input.category??'all';
 if(category!=='all'&&!categories.some(c=>c===category))return null;
 const cursor=input.cursor??'0';
 if(!/^\d{1,2}$/.test(cursor)||Number(cursor)%pageSize!==0||Number(cursor)>items.length)return null;
 const matches=items.filter(([,c,en,ar])=>(category==='all'||category===c)&&(!query||`${en} ${ar}`.toLocaleLowerCase().includes(query)));
 const start=Number(cursor);const end=start+pageSize;
 return {products:matches.slice(start,end),nextCursor:end<matches.length?String(end):null,total:matches.length};
}
