// NeoOS frontend API client
const NEOOS_API_BASE='http://localhost:5001/api';
const NeoOSAPI={
 token(){return sessionStorage.getItem('neoosToken')},
 async request(path,options={}){const headers={...(options.headers||{})};const t=this.token();if(t)headers.Authorization='Bearer '+t;if(options.body&&!(options.body instanceof FormData))headers['Content-Type']='application/json';const r=await fetch(NEOOS_API_BASE+path,{...options,headers});let d={};try{d=await r.json()}catch(_){}if(!r.ok)throw new Error(d.message||'Request failed ('+r.status+')');return d},
 get(p){return this.request(p)},post(p,b){return this.request(p,{method:'POST',body:JSON.stringify(b)})},put(p,b){return this.request(p,{method:'PUT',body:JSON.stringify(b)})},delete(p){return this.request(p,{method:'DELETE'})},logout(){sessionStorage.removeItem('neoosToken');sessionStorage.removeItem('neoosUser')}
};
