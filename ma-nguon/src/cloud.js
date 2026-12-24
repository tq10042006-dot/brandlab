/* ===== 5B. KHO DỮ LIỆU CHUNG (Firebase) =====
   Có file ket-noi.txt cạnh index.html thì mọi máy dùng chung một kho; không có thì dữ liệu chỉ nằm trên máy đang mở.
   Phần còn lại của website vẫn đọc và sửa S như cũ; ở đây so S với bản đã đồng bộ rồi gửi phần thay đổi lên kho. */
const SDK='https://www.gstatic.com/firebasejs/10.14.1/firebase-', QID='32345678', PART=7e5;
const CL={on:0,uid:'',gen:0,base:new Map,srv:new Set,subs:[],last:Promise.resolve(),pend:0,got:new Set,note0:0};
/* đổi thành chữ với thứ tự khóa cố định, để so sánh hai bản dữ liệu */
const js=o=>JSON.stringify(o,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(x=>[x,v[x]])):v);
const LISTS=['users','orders','designs','packs','combos','chats','claims','outs','notes','logs'];
function rows(){
 const r=[];for(const c of LISTS)for(const o of S[c])if(o.id!==undefined&&!o.gh)r.push([c,String(o.id),o]);
 r.push(['meta','cfg',S.cfg],['meta','cats',{sty:S.sty,top:S.top}]);return r;
}
const rebase=()=>{CL.base=new Map(rows().map(([c,i,o])=>[c+'/'+i,js(o)]))};
/* phần hồ sơ nhà thiết kế ai cũng xem được; email, số điện thoại, CV nằm riêng, chỉ chính chủ và quản trị viên đọc được */
const PUB=['id','no','role','name','spec','bio','photo','status','created'];
const pubOf=u=>Object.fromEntries(PUB.filter(k=>u[k]!==undefined).map(k=>[k,u[k]]));
const rvOf=o=>({id:o.id,designer:o.designer,customer:o.customer,kn:U(o.customer)?.name||o.kn||'Khách hàng',project:o.project,done:o.done||o.review.at,review:o.review});

/* gửi mọi thay đổi trong S lên kho */
function push(){
 const F=CL.F,b=F.writeBatch(CL.db),now=new Set;let n=0;const at=(c,i)=>F.doc(CL.db,c,i);
 for(const [c,i,o] of rows()){
  const k=c+'/'+i,j=js(o),old=CL.base.get(k);now.add(k);if(old===j)continue;
  const v=JSON.parse(j),w=old&&JSON.parse(old);CL.base.set(k,j);n++;
  if(!w||!CL.srv.has(k)){b.set(at(c,i),v);CL.srv.add(k)}
  else{
   const p={};
   for(const f of new Set([...Object.keys(v),...Object.keys(w)])){
    if(js(v[f])===js(w[f]))continue;
    if(v[f]===undefined)p[f]=F.deleteField();
    else if(f==='read')for(const u of Object.keys(v[f])){if(v[f][u]!==w[f]?.[u])p['read.'+u]=v[f][u]}
    else if(Array.isArray(v[f])&&Array.isArray(w[f])&&w[f].length&&v[f].length>w[f].length&&typeof v[f][0]==='object'&&js(v[f].slice(0,w[f].length))===js(w[f]))p[f]=F.arrayUnion(...v[f].slice(w[f].length));
    else p[f]=v[f];
   }
   b.update(at(c,i),p);
  }
  if(c==='users'&&v.role==='ntk')b.set(at('designers',i),pubOf(v));
  if(c==='orders'&&v.review&&js(v.review)!==js(w?.review))b.set(at('reviews',i),rvOf(v));
 }
 for(const k of [...CL.base.keys()])if(!now.has(k)){
  const [c,i]=k.split(/\/(.*)/s),del=/^(users|designs|packs)$/.test(c)&&SEEDED.has(k);CL.base.delete(k);CL.srv.delete(k);n++;
  del?b.set(at(c,i),{id:i,del:true}):b.delete(at(c,i));if(c==='users')del?b.set(at('designers',i),{id:i,del:true}):b.delete(at('designers',i));
 }
 if(!n)return;
 CL.pend++;const slow=setTimeout(()=>toast('Mạng chậm, thay đổi chưa lên kho chung. Bạn giữ trang mở giúp.',1),9000),g=CL.gen;
 CL.last=b.commit().catch(e=>{console.error('BrandLab: không lưu được',e.code||e);if(g===CL.gen){toast('Thay đổi vừa rồi chưa lưu được, trang đã tải lại dữ liệu mới nhất.',1);return start(CL.au.currentUser).then(()=>{close_();render()})}}).finally(()=>{clearTimeout(slow);CL.pend--});
}
addEventListener('beforeunload',e=>{if(CL.pend)e.preventDefault()});

/* nhận một mục từ kho về S */
let SEEDED=new Set;
const who=(id,name)=>{if(id&&!U(id))S.users.push({id,role:'kh',name:name||'Khách hàng',email:'',phone:'',status:'Đang hoạt động',created:0,favs:[],gh:1})};
function put(col,id,v){
 const adm=ses===QID,gone=!v||v.del;
 if(col==='meta'){if(!v)return;if(id==='cfg')S.cfg={...S.cfg,...v};else{S.sty=v.sty;S.top=v.top}CL.srv.add('meta/'+id);CL.base.set('meta/'+id,js(id==='cfg'?S.cfg:v));return}
 if(col==='reviews'){
  if(adm||v&&[v.designer,v.customer].includes(ses))return;const i=S.orders.findIndex(o=>o.gh&&o.id===id);if(i>=0)S.orders.splice(i,1);
  if(!gone){who(v.customer,v.kn);S.orders.push({...v,gh:1,status:'Hoàn thành',created:v.done,total:0,coc:0,fee:0,drafts:[],fbs:[],pays:[],files:[],atts:[],paid:{coc:0,sua:0,conlai:0}})}return;
 }
 const pub=col==='designers';if(pub){if(adm||id===ses)return;col='users'}
 const k=col+'/'+id,L=S[col],i=L.findIndex(o=>String(o.id)===id&&!(o.gh&&col==='users'));
 if(gone){if(i>=0)L.splice(i,1);CL.base.delete(k);CL.srv.delete(k);return}
 if(!pub)CL.srv.add(k);
 const o=pub?{email:'',phone:'',favs:[],cv:null,folio:[],...L[i],...v}:v;
 if(js(o)===CL.base.get(k)&&i>=0)return;
 if(col==='orders'||col==='users'){const g=L.findIndex(x=>x.gh&&String(x.id)===id);if(g>=0&&i<0)L.splice(g,1)}
 const j=L.findIndex(x=>String(x.id)===id);j>=0?L[j]=o:L.push(o);CL.base.set(k,js(o));
 if(!adm&&(col==='orders'||col==='chats'))who(o.customer||o.kh,o.kn);
 if(col==='orders')needImgs(o);
}
const newest=(a,b)=>b.at-a.at;
/* vẽ lại sau khi có dữ liệu mới; đang gõ dở hoặc đang mở hộp thoại thì chờ xong */
let rt;const refresh=()=>{clearTimeout(rt);rt=setTimeout(()=>{if(!CL.on)return;if(ses&&!me()){setSes('');toast('Tài khoản này không còn trên hệ thống.',1);return}if(busy()){ui.stale=1;const h=$('#app header');if(h&&role())h.outerHTML=header(at()[0])}else render()},40)};
function sub(name,q){
 const g=CL.gen,F=CL.F;return new Promise(ok=>{
  let first=1;const un=F.onSnapshot(q,s=>{
   if(g!==CL.gen)return;
   const ch=s.docChanges?s.docChanges().map(c=>[c.doc.id,c.type==='removed'?null:c.doc.data()]):[[s.id,s.exists()?s.data():null]];
   const fresh=name==='notes'&&!first?ch.filter(([i,v])=>v?.new&&v.to===ses&&!S.notes.some(n=>String(n.id)===i)).map(c=>c[1]):[];
   ch.forEach(([i,v])=>put(name,i,v));if(['notes','logs','claims'].includes(name))S[name].sort(newest);
   if(first){first=0;ok()}else if(ch.length)refresh();fresh.slice(-2).forEach(n=>toast(n.text));
  },e=>{console.error('BrandLab: không đọc được '+name,e.code||e);if(first){first=0;ok(name)}});
  CL.subs.push(un);
 });
}
/* bắt đầu lại với đúng một người dùng: xóa sạch dữ liệu của người trước rồi mới nghe dữ liệu của người mới */
const blank=()=>{Object.assign(ui,{atts:[],f:null,op:'',ot:'',cur:'',full:'',hf:[],dl:null,after:null,reg:{cv:[],folio:[]},up:{g:{k:'xaydung'},v:0}})};
async function start(user){
 const g=++CL.gen,F=CL.F,d=CL.db,c=n=>F.collection(d,n),q=(n,f,v)=>F.query(c(n),F.where(f,'==',v));
 CL.subs.splice(0).forEach(f=>f());ses='';CL.uid=user?.uid||'';
 let adm=false;if(user){adm=await admMail(user.email||'');if(!adm&&!(await F.getDoc(F.doc(d,'users',user.uid))).exists())user=null,CL.uid='',adm=null;if(g!==CL.gen)return}
 S=upgrade(seed());S.cfg.mb=5;S.logs.forEach((l,i)=>l.id='mau'+i);if(adm)U(QID).email=user.email;
 rebase();CL.srv=new Set;SEEDED=new Set(CL.base.keys());ses=adm?QID:user?user.uid:'';
 const w=[['designs',c('designs')],['packs',c('packs')],['combos',c('combos')],['meta',c('meta')],['designers',c('designers')],['reviews',c('reviews')]];
 if(adm)w.push(['users',c('users')],['orders',c('orders')],['claims',c('claims')],['outs',c('outs')],['notes',q('notes','to',QID)],['logs',F.query(c('logs'),F.orderBy('at','desc'),F.limit(200))]);
 else if(user){
  const u=user.uid;await sub('users',F.doc(d,'users',u));const r=role();w.push(['notes',q('notes','to',u)]);
  if(r==='kh')w.push(['orders',q('orders','customer',u)],['chats',q('chats','kh',u)],['claims',q('claims','by',u)]);
  else w.push(['orders',q('orders','designer',u)],['chats',q('chats','ntk',u)],['outs',q('outs','ntk',u)]);
 }
 const r=await Promise.race([Promise.all(w.map(([n,x])=>sub(n,x))),new Promise(ok=>setTimeout(ok,20000,['mạng']))]);
 if(g!==CL.gen)return;const lost=r.filter(Boolean);if(lost.length)toast('Chưa tải được: '+lost.join(', ')+'. Bạn tải lại trang giúp.',1);
 return adm===null?'nodoc':'ok';
}
async function leave(){blank();const g=++CL.gen;CL.subs.splice(0).forEach(f=>f());S.orders=[];S.notes=[];await Promise.race([CL.last,new Promise(r=>setTimeout(r,3000))]);await CL.A.signOut(CL.au).catch(()=>{});if(g===CL.gen){await start(null);render()}}

/* tệp và ảnh: cắt nhỏ rồi cất trong kho chung, vì mỗi ô của kho chỉ chứa được khoảng 1 MB */
const cid=p=>p+(crypto.randomUUID?.()||Date.now()+''+Math.random()).replace(/[^\w]/g,'');
async function putBlob(k,t){const n=Math.ceil(t.length/PART)||1,o=CL.au.currentUser?.uid;await Promise.all(Array.from({length:n},(_,i)=>CL.F.setDoc(CL.F.doc(CL.db,'blobs',k+'_'+i),{o,n,d:t.slice(i*PART,(i+1)*PART)})))}
async function getText(k){const one=async i=>{const s=await CL.F.getDoc(CL.F.doc(CL.db,'blobs',k+'_'+i));if(!s.exists())throw 0;return s.data()},a=await one(0),r=await Promise.all(Array.from({length:a.n-1},(_,i)=>one(i+1)));return [a,...r].map(x=>x.d).join('')}
const toData=f=>new Promise((ok,no)=>{const r=new FileReader;r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)});
const toBlob=t=>{const i=t.indexOf(','),b=atob(t.slice(i+1)),a=new Uint8Array(b.length);for(let x=0;x<b.length;x++)a[x]=b.charCodeAt(x);return new Blob([a],{type:t.slice(5,i).split(';')[0]})};
const FC=new Map;
/* lấy một tệp theo mã, dù kho nằm ở máy này hay ở kho chung */
const fileOf=async k=>{if(!CL.on)return idb('readonly',s=>s.get(k));if(!FC.has(k))FC.set(k,toBlob(await getText(k)));return FC.get(k)};
function needImgs(o){for(const d of o.drafts||[])for(const g of gsOf(d))if(g?.ik&&!(g.ik in IM)){IM[g.ik]='';getText(g.ik).then(t=>{IM[g.ik]=t;refresh()}).catch(()=>{delete IM[g.ik]})}}

/* tài khoản */
const ERR={'auth/invalid-email':'Email chưa đúng định dạng.','auth/invalid-credential':'Email hoặc mật khẩu chưa đúng.','auth/user-not-found':'Email hoặc mật khẩu chưa đúng.','auth/wrong-password':'Email hoặc mật khẩu chưa đúng.','auth/email-already-in-use':'Email này đã được đăng ký. Bạn hãy đăng nhập, hoặc bấm Quên mật khẩu.','auth/weak-password':'Mật khẩu quá yếu, bạn dùng ít nhất 6 ký tự.','auth/too-many-requests':'Thử sai quá nhiều lần, bạn đợi vài phút rồi thử lại.','auth/network-request-failed':'Không có mạng, bạn kiểm tra kết nối rồi thử lại.','auth/operation-not-allowed':'Kho dữ liệu chưa bật đăng nhập bằng Email/Password.','auth/configuration-not-found':'Kho dữ liệu chưa bật đăng nhập bằng Email/Password.','permission-denied':'Kho dữ liệu đang từ chối. Kiểm tra lại phần Rules.'};
const errOf=e=>ERR[e?.code]||'Có lỗi khi nối với kho dữ liệu, bạn thử lại sau ít phút.';
const OW=KEY+'-otp', wait_=v=>{try{v?sessionStorage.setItem(OW,1):sessionStorage.removeItem(OW)}catch{}};
const CF={
 async login(k,pw,f){
  if(!mailOk(k))return bad(f,'Bạn nhập email đã đăng ký.');const b=$('.btn',f);b.disabled=true;bad(f,'');
  try{
   const {user}=await CL.A.signInWithEmailAndPassword(CL.au,k,pw),adm=await admMail(user.email),s=adm?null:await CL.F.getDoc(CL.F.doc(CL.db,'users',user.uid));
   if(!adm&&!s.exists()){await CL.A.signOut(CL.au);return bad(f,'Tài khoản này chưa hoàn tất đăng ký. Bạn vào Đăng ký và nhập lại đúng email, mật khẩu này.')}
   const go2=async()=>{await start(user);wait_();enter(me())};
   if(s?.data().role==='ntk'){wait_(1);askOtp(k,go2)}else await go2();
  }catch(e){bad(f,errOf(e))}finally{b.disabled=false}
 },
 /* u: hồ sơ chưa có mã; tệp của nhà thiết kế được gửi lên sau khi tạo xong tài khoản */
 async register(u,p){
  const f=$('dialog form'),b=$('.btn',f);b.disabled=true;b.textContent='Đang tạo tài khoản...';let c;
  try{
   try{c=await CL.A.createUserWithEmailAndPassword(CL.au,u.email,p)}
   catch(e){if(e.code!=='auth/email-already-in-use')throw e;try{c=await CL.A.signInWithEmailAndPassword(CL.au,u.email,p)}catch{throw e}if((await CL.F.getDoc(CL.F.doc(CL.db,'users',c.user.uid))).exists()){await CL.A.signOut(CL.au);throw e}}
   const id=c.user.uid;u={...u,id,no:(u.role==='kh'?'1':'2')+String(Math.floor(1e6+Math.random()*9e6))};
   if(u.role==='ntk'){b.textContent='Đang gửi CV và portfolio...';const cv=[],fo=[];await store(ui.reg.cv,CVX,cv);await store(ui.reg.folio,FOX,fo);if(!cv.length||!fo.length)throw {code:'tep'};u.cv=cv[0];u.folio=fo}
   const F=CL.F,w=F.writeBatch(CL.db),v=JSON.parse(js(u));w.set(F.doc(CL.db,'users',id),v);if(u.role==='ntk')w.set(F.doc(CL.db,'designers',id),pubOf(v));await w.commit();
   blank();await start(c.user);hello(me());enter(me());
  }catch(e){console.error('BrandLab: đăng ký',e.code||e);if(f.isConnected){bad(f,e?.code==='tep'?'Chưa gửi được CV hoặc portfolio. Bạn kiểm tra mạng rồi bấm Xác nhận lại.':errOf(e));b.disabled=false;b.textContent='Xác nhận'}}
 },
 async forgot(k,f){
  if(!mailOk(k))return bad(f,'Bạn nhập email đã đăng ký.');
  try{await CL.A.sendPasswordResetEmail(CL.au,k)}catch(e){if(!/user-not-found/.test(e.code))return bad(f,errOf(e))}
  modal('Kiểm tra hộp thư của bạn',`<p>Nếu <b>${E(k)}</b> đã đăng ký, bạn sẽ nhận được thư có liên kết đặt mật khẩu mới sau ít phút.</p><p class="nt">Không thấy thư thì xem thêm mục Thư rác (Spam).</p><button class="btn" data-do="close">Đã hiểu</button>`,1);
 },
 async pw(old,p,f){
  try{const u=CL.au.currentUser;await CL.A.reauthenticateWithCredential(u,CL.A.EmailAuthProvider.credential(u.email,old));await CL.A.updatePassword(u,p)}catch(e){return bad(f,/credential|wrong-password/.test(e.code)?'Mật khẩu cũ chưa đúng.':errOf(e))}
  log('Đổi mật khẩu');done('Đã đổi mật khẩu');
 },
};

/* mở website: có file kết nối thì vào kho chung, không thì chạy trên máy này */
const cfgOf=t=>{const c={};for(const k of ['apiKey','authDomain','projectId','storageBucket','messagingSenderId','appId']){const m=t.match(new RegExp(k+`["']?\\s*:\\s*["']([^"']+)["']`));if(m)c[k]=m[1]}return c};
const down=(t,code='')=>{$('#app').innerHTML=`<main class="wrap"><div class="empty"><p><b>Chưa nối được với kho dữ liệu chung</b></p><p>${t}</p>${code?`<p class="mute">Mã lỗi: ${E(code)}</p>`:''}<button class="btn" data-do="retry">Thử lại</button></div></main>`};
async function boot(){
 const local=()=>{render();if(window.indexedDB)loadImgs().then(n=>{if(n&&['orders','reviews'].includes(at()[0])&&!$('dialog'))render()}).catch(()=>{})};
 if(!/^https?:$/.test(location.protocol)||window.claude)return local();
 let t;try{const r=await fetch('ket-noi.txt',{cache:'no-store'});if(r.status===404)return local();if(!r.ok)throw 0;t=await r.text()}catch{return down('Bạn kiểm tra mạng rồi bấm Thử lại.')}
 const c=cfgOf(t);if(!c.apiKey||!c.projectId)return down('File <b>ket-noi.txt</b> chưa đúng nội dung: cần có đoạn firebaseConfig chép từ Firebase.');
 try{
  const [a,u,f]=await Promise.all(['app','auth','firestore'].map(n=>import(SDK+n+'.js'))),app=a.initializeApp(c);
  CL.A=u;CL.F=f;CL.au=u.initializeAuth(app,{persistence:u.browserSessionPersistence});CL.au.languageCode='vi';CL.db=f.initializeFirestore(app,{ignoreUndefinedProperties:true});CL.on=1;ses='';
  await Promise.race([Promise.all([CL.au.authStateReady(),f.getDocFromServer(f.doc(CL.db,'meta','cfg'))]),new Promise((_,no)=>setTimeout(no,20000,{code:'unavailable'}))]);
  let half;try{half=sessionStorage.getItem(OW)}catch{}if(half){await u.signOut(CL.au);wait_()}
  await start(CL.au.currentUser);render();
 }catch(e){console.error('BrandLab: mở kho',e);const k=e?.code||'';down(k==='permission-denied'?'Kho dữ liệu đang từ chối. Bạn dán lại phần <b>Rules</b> trong Firestore rồi bấm Publish.':k==='not-found'?'Chưa tạo <b>Firestore Database</b> trong Firebase.':/api-key/.test(k)?'File <b>ket-noi.txt</b> có mã chưa đúng, bạn chép lại đoạn firebaseConfig.':'Bạn kiểm tra mạng rồi bấm Thử lại. Nếu mới tạo kho, bạn xem lại đã tạo <b>Firestore Database</b> trong Firebase chưa.',k)}
}
