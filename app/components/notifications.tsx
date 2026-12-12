'use client';
import {useEffect,useState} from 'react';
import type { Locale } from '../../lib/catalog';
const messages={en:{on:'Enable notifications',off:'Stop notifications',pending:'Working…',error:'Notifications could not be changed on this device.',enabled:'Notification requested.',disabled:'Notifications stopped.'},ar:{on:'فعّل الإشعارات',off:'أوقف الإشعارات',pending:'جارٍ التنفيذ…',error:'تعذّر تغيير الإشعارات على هذا الجهاز.',enabled:'تم طلب إرسال الإشعار.',disabled:'أُوقفت الإشعارات.'}};
export default function Notifications({locale}:{locale:Locale}){
 const [config,setConfig]=useState<{registration:ServiceWorkerRegistration;key:string}|null>(null);const [sub,setSub]=useState<PushSubscription|null>(null);const [busy,setBusy]=useState(false);const [state,setState]=useState<'error'|'enabled'|'disabled'|null>(null);const t=messages[locale];
 useEffect(()=>{if(!('serviceWorker' in navigator)||!('PushManager' in window)||!('Notification' in window))return;
 const abort=new AbortController();void (async()=>{try{const data=await (await fetch('/api/push',{signal:abort.signal})).json();if(!data.enabled)return;const registration=await navigator.serviceWorker.ready;const active=await registration.pushManager.getSubscription();if(!abort.signal.aborted){setSub(active);setConfig({registration,key:data.key});}}catch{}})();return()=>abort.abort();},[]);
 async function toggle(){if(!config||busy)return;setBusy(true);setState(null);let created:PushSubscription|null=null;
 try{if(sub){await sub.unsubscribe();setSub(null);setState('disabled');return;}
 created=await config.registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:config.key});
 const res=await fetch('/api/push',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({subscription:created.toJSON(),locale})});if(!res.ok)throw Error('Could not send');setSub(created);setState('enabled');
 }catch{if(created)try{await created.unsubscribe();}catch{}setState('error');}finally{setBusy(false);}}
 if(!config)return null;return <section aria-label={t.on}><button className="btn" onClick={()=>void toggle()} disabled={busy}>{busy?t.pending:sub?t.off:t.on}</button>{state&&<p role="status">{t[state]}</p>}</section>;
}
