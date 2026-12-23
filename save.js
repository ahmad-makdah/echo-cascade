/* Private, origin-scoped save storage. No network or URL carries progress. */
(function(root){
'use strict';
function create(key, validate, env=root){
 const newer=(a,b)=>Number(a?.savedAt||0)>Number(b?.savedAt||0);
 const decode=value=>{try{return validate(typeof value==='string'?JSON.parse(value):value);}catch{return null;}};
 const readLocal=()=>{try{return decode(env.localStorage.getItem(key));}catch{return null;}};
 let idb;try{idb=env.indexedDB;}catch{}
 let dbPromise, queue=Promise.resolve();
 function database(){
  if(!idb)return Promise.resolve(null);
  if(dbPromise)return dbPromise;
  dbPromise=new Promise(resolve=>{
   let settled=false;const finish=db=>{if(settled){db?.close();return;}settled=true;env.clearTimeout?.(timer);resolve(db);};
   const timer=env.setTimeout(()=>finish(null),2000);
   try{const req=idb.open('echo-cascade-private-saves',1);
    req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('saves'))req.result.createObjectStore('saves');};
    req.onsuccess=()=>{const db=req.result;db.onversionchange=()=>{db.close();dbPromise=null;};finish(db);};
    req.onerror=req.onblocked=()=>finish(null);
   }catch{finish(null);}
  });return dbPromise;
 }
 async function readBackup(){const db=await database();if(!db)return null;return new Promise(resolve=>{try{const tx=db.transaction('saves','readonly'),req=tx.objectStore('saves').get(key);req.onsuccess=()=>resolve(decode(req.result));req.onerror=tx.onabort=()=>resolve(null);}catch{resolve(null);}});}
 async function load(){const local=readLocal(),backup=await readBackup();return newer(backup,local)?{profile:backup,source:'backup',needsSync:true}:local?{profile:local,source:'local',needsSync:!backup||newer(local,backup)||local.savedAt===0}:backup?{profile:backup,source:'backup',needsSync:true}:{profile:null,source:null,needsSync:false};}
 async function writeBackup(snapshot,previous){const db=await database();if(!db)return 'unavailable';return new Promise(resolve=>{try{const tx=db.transaction('saves','readwrite'),os=tx.objectStore('saves'),req=os.get(key);let result='saved';req.onsuccess=()=>{const existing=decode(req.result);if(Number(existing?.savedAt||0)>previous){result='conflict';return;}os.put(snapshot,key);};tx.oncomplete=()=>resolve(result);tx.onerror=tx.onabort=()=>resolve('unavailable');}catch{resolve('unavailable');}});}
 function save(profile){
  const previous=Number(profile.savedAt||0),current=readLocal();
  if(Number(current?.savedAt||0)>previous)return {conflict:true,local:false,backup:Promise.resolve('conflict')};
  profile.savedAt=Math.max(Date.now(),previous+1);
  const snapshot=JSON.stringify(profile);let local=false;
  try{env.localStorage.setItem(key,snapshot);local=true;}catch{}
  const backup=queue=queue.catch(()=>{}).then(()=>writeBackup(snapshot,previous)).catch(()=> 'unavailable');
  return {conflict:false,revision:profile.savedAt,local,backup};
 }
 return {hasBackup:Boolean(idb),readLocal,load,save};
}
root.EchoSave={create};if(typeof module!=='undefined'&&module.exports)module.exports=root.EchoSave;
})(typeof window==='undefined'?globalThis:window);
