export function validPushEndpoint(input:unknown){
 if(typeof input!=='string'||input.length>2048)return false;
 try{const u=new URL(input);if(u.protocol!=='https:'||u.username||u.password||u.port||u.search||u.hash||!u.pathname)return false;
 return (u.hostname==='fcm.googleapis.com'&&u.pathname.startsWith('/fcm/send/'))||(u.hostname==='updates.push.services.mozilla.com'&&u.pathname.startsWith('/wpush/'))||(u.hostname==='web.push.apple.com'&&/^\/Q[A-Za-z0-9_-]{16,}$/.test(u.pathname));}catch{return false;}
}
