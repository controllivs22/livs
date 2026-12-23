/* Roda antes do app: separa os dados por conta e troca os serviços do Claude por Firebase + Google Drive */
(function(){
var uid=null;try{uid=localStorage.getItem('lc_uid')}catch(e){}
if(!uid){location.replace('index.html');throw new Error('sem login')}
var SP=Storage.prototype,g=SP.getItem,s=SP.setItem,r=SP.removeItem,pre='u:'+uid+':';
function k(x){x=String(x);return x==='lc_uid'||x.indexOf('firebase')===0||x.indexOf('u:')===0?x:pre+x}
SP.getItem=function(x){return g.call(this,k(x))};SP.setItem=function(x,v){return s.call(this,k(x),v)};SP.removeItem=function(x){return r.call(this,k(x))};
var io=IDBFactory.prototype.open;IDBFactory.prototype.open=function(n,v){if(String(n).indexOf('lc-')===0)n=pre+n;return v===undefined?io.call(this,n):io.call(this,n,v)};
window.rvA=window.rvA||'';window.rvR=window.rvR||0;window.rvC=window.rvC||0;
var C=window.LC_CONFIG;firebase.initializeApp(C.firebase);
var auth=firebase.auth(),fs=firebase.firestore();
function sair(){try{r.call(localStorage,'lc_uid')}catch(e){}try{r.call(sessionStorage,pre+'g')}catch(e){}return auth.signOut().catch(function(){}).then(function(){location.replace('index.html')})}
window.lcSair=sair;
var ready=new Promise(function(ok){var off=auth.onAuthStateChanged(function(u){off();if(!u||u.uid!==uid){sair();return}ok(u)})});
function snap(x){return{id:x.id,exists:x.exists,data:function(){return x.data()}}}
function doc(p){var d=fs.doc(p);return{get:function(){return d.get().then(snap)},set:function(o){return d.set(o)},delete:function(){return d.delete()},onSnapshot:function(cb,eb){return d.onSnapshot(function(x){cb(snap(x))},eb||function(){})}}}
var db={doc:doc,collection:function(p){return{get:function(){return fs.collection(p).get().then(function(q){var l=q.docs.map(snap);return{docs:l,forEach:function(f){l.forEach(f)}}})}}}};
var downloads={save:async function(o){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([o.data],{type:'application/json'}));a.download=o.filename;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},60000)}};
/* ---- Google Drive: cada conta autoriza o próprio Drive; o app só enxerga arquivos que ele mesmo criou ---- */
function token(){try{var t=JSON.parse(sessionStorage.getItem('g')||'null');return t&&t.exp>Date.now()?t.t:null}catch(e){return null}}
window.lcDriveAuth=function(){return new Promise(function(ok,no){if(token())return ok();if(!C.googleClientId)return no(new Error('Drive ainda não configurado'));if(!window.google||!google.accounts)return no(new Error('sem conexão com o Google'));
 google.accounts.oauth2.initTokenClient({client_id:C.googleClientId,scope:'https://www.googleapis.com/auth/drive.file',callback:function(t){if(!t.access_token)return no(new Error('não autorizado'));sessionStorage.setItem('g',JSON.stringify({t:t.access_token,exp:Date.now()+(+t.expires_in-60)*1000}));ok()},error_callback:function(){no(new Error('janela do Google fechada'))}}).requestAccessToken()})};
window.lcDriveClick=function(){lcDriveAuth().then(function(){var b=document.getElementById('lcdp');if(b)b.remove();return lcDrive(true)}).catch(function(e){alert('Drive: '+e.message)})};
async function api(url,opt){var t=token();if(!t)throw new Error('toque em "Enviar ao Drive agora" para autorizar');opt=opt||{};opt.headers=Object.assign({Authorization:'Bearer '+t},opt.headers||{});var res=await fetch(url,opt);if(res.status===401){sessionStorage.removeItem('g')}if(!res.ok)throw new Error('o Drive respondeu '+res.status);return res.json()}
var F='https://www.googleapis.com/drive/v3/files';
var mcp={callTool:async function(srv,tool,a){
 if(tool==='create_file'){var b='lc'+Date.now(),body='--'+b+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+JSON.stringify({name:a.title,mimeType:'application/json'})+'\r\n--'+b+'\r\nContent-Type: application/json\r\n\r\n'+a.textContent+'\r\n--'+b+'--';
  return{payload:await api('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id',{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+b},body:body})}}
 if(tool==='search_files'){var u=F+'?pageSize=100&fields=nextPageToken,files(id,name)&q='+encodeURIComponent("name contains 'livs-backup-' and trashed=false")+(a.pageToken?'&pageToken='+a.pageToken:'');var x=await api(u);return{payload:{files:(x.files||[]).map(function(f){return{id:f.id,title:f.name}}),nextPageToken:x.nextPageToken}}}
 if(tool==='trash_file')return{payload:await api(F+'/'+a.fileId,{method:'PATCH',headers:{'Content-Type':'application/json'},body:'{"trashed":true}'})}}};
window.claude={use:async function(n){if(n==='downloads')return downloads;if(n==='mcp')return mcp;await ready;if(n==='user')return{id:async function(){return uid}};if(n==='db')return db;return null}};
/* aviso quando o backup do período ainda não foi para o Drive */
setInterval(function(){if(!C.googleClientId||token()||document.getElementById('lcdp'))return;var n=new Date(),p=function(v){return('0'+v).slice(-2)},slot=n.getFullYear()+'-'+p(n.getMonth()+1)+'-'+p(n.getDate())+(n.getHours()<12?'a':'b');
 if(localStorage.getItem('lc_drv')===slot||window.lcdpOff===slot)return;window.lcdpOff=slot;var d=document.createElement('button');d.id='lcdp';d.textContent='☁️ Backup no Drive pendente · tocar';d.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:8px;z-index:9999;padding:8px 14px;border-radius:99px;border:0;background:#6a4cf0;color:#fff;font:13px sans-serif';d.onclick=lcDriveClick;document.body.appendChild(d)},30000);
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
if('serviceWorker' in navigator)addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
})();
