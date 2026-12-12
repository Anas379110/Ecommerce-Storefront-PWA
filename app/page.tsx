import Shop from './components/shop';
import {readCatalog} from '../lib/catalog';
export const revalidate=3600;
export default function Page(){return <Shop initial={readCatalog({})!}/>}
