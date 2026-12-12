import { configureStore, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {Locale} from '../../lib/catalog';
interface State { locale:Locale; cart:Record<string,number> }
const initialState:State={locale:'en',cart:{}};
const shop=createSlice({name:'shop',initialState,reducers:{
 hydrate:(_s, a:PayloadAction<State>)=>a.payload,
 language:(s,a:PayloadAction<Locale>)=>{s.locale=a.payload;},
 quantity:(s,a:PayloadAction<{id:string;delta:number}>)=>{const {id,delta}=a.payload; const n=Math.min(9,Math.max(0,(s.cart[id]??0)+delta)); if(n)s.cart[id]=n;else delete s.cart[id];},
}});
export const {hydrate,language,quantity}=shop.actions;
export const createShopStore=()=>configureStore({reducer:shop.reducer});
export function recoverState(raw:string|null, ids:readonly string[]):State {
 try{const r=JSON.parse(raw??'null');if(!r||typeof r!=='object')return initialState;
 const cart:Record<string,number>={};for(const id of ids){const q=r.cart?.[id];if(Number.isInteger(q)&&q>0&&q<=9)cart[id]=q;}
 return {locale:r.locale==='ar'?'ar':'en',cart};}catch{return initialState;}
}
