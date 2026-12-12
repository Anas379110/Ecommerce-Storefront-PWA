import { readCatalog } from '../../../lib/catalog';
export function GET(request: Request) {
 const p=new URL(request.url).searchParams;
 const data=readCatalog({q:p.get('q')??undefined,category:p.get('category')??undefined,cursor:p.get('cursor')??undefined});
 return data?Response.json(data,{headers:{'Cache-Control':'public, max-age=60, stale-while-revalidate=300'}}):Response.json({error:'Invalid catalog filter'},{status:400});
}
