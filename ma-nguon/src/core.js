/* ===== 3. HÀM DÙNG CHUNG ===== */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const vnd=n=>Math.round(n).toLocaleString('vi-VN')+'đ', p2=n=>String(n).padStart(2,'0');
const day=t=>{const d=new Date(t);return `${p2(d.getDate())}/${p2(d.getMonth()+1)}/${d.getFullYear()}`};
const time=t=>{const d=new Date(t);return `${p2(d.getHours())}:${p2(d.getMinutes())} - ${day(t)}`};
const iso=t=>{const d=new Date(t);return `${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`};
const fromIso=(s,end)=>{const [y,m,d]=s.split('-').map(Number);return +new Date(y,m-1,d,end?23:0,end?59:0,end?59:0)};
const IC={
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
 heart:'<path d="M12 20C5 15 3 11.5 3 8.5A4.5 4.5 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 11.500 19 15 12 20Z"/>',
 bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4ZM10 21h4"/>',
 chat:'<path d="M4 5h16v11h-7l-4 4v-4H4ZM8 9h8M8 12h5"/>',
 check:'<path d="M5 12.500L10 17.500 19 7"/>',
 up:'<path d="M12 16V6M8 10l4-4 4 4M5 19h14"/>',
 down:'<path d="M12 5v10M8 11l4 4 4-4M5 19h14"/>',
 eye:'<path d="M2 12C5 7 8.500 5 12 5s7 2 10 7c-3 5-6.500 7-10 7s-7-2-10-7Z"/><circle cx="12" cy="12" r="3"/>',
 eyeoff:'<path d="M2 12C5 7 8.500 5 12 5s7 2 10 7c-3 5-6.500 7-10 7s-7-2-10-7Z"/><circle cx="12" cy="12" r="3"/><path d="M4 4l16 16"/>',
 lock:'<path d="M6 11h12v9H6ZM8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>',
 star:'<path fill="currentColor" d="M12 3l2.800 5.900 6.400.8-4.700 4.400 1.200 6.400L12 17.400l-5.700 3.100 1.200-6.400L2.800 9.700l6.400-.8Z"/>'};
const ic=(n,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${IC[n]}</svg>`;
const tag=s=>`<span class="tag ${/^(Hoàn thành|Đang hoạt|Công khai|Đang bán|Đã chi|Đã xử|Đã thanh)/.test(s)?'ok':/^(Đã hủy|Tạm khóa|Bị từ|Từ chối|Ngừng)/.test(s)?'no':/^(Chờ|Đang xử)/.test(s)?'wa':s==='V.I.P'?'vip':''}">${E(s)}</span>`;

/* dữ liệu S được lưu trong trình duyệt của người xem */
let S,warned=0;
const load=()=>{try{const s=JSON.parse(localStorage.getItem(KEY));if(s?.v===1)return upgrade(s)}catch{}return upgrade(seed())};
const save=()=>{if(CL.on)return push();try{localStorage.setItem(KEY,JSON.stringify(S))}catch{if(!warned++)toast('Trình duyệt hết chỗ lưu hoặc đang chặn lưu dữ liệu. Thay đổi sẽ mất khi tải lại trang.',1)}};
S=load();
/* mỗi tab nhớ người đăng nhập riêng, để mở hai tab với hai tài khoản cùng lúc */
let ses='';
const setSes=id=>{ses=id;if(CL.on){if(!id)leave();return}try{sessionStorage.setItem(KEY+'-tk',id);localStorage.setItem(KEY+'-tk',id)}catch{}};
try{ses=sessionStorage.getItem(KEY+'-tk')??localStorage.getItem(KEY+'-tk')??'';sessionStorage.setItem(KEY+'-tk',ses)}catch{}
const U=id=>S.users.find(u=>u.id===id), me=()=>U(ses), nm=id=>E(U(id)?.name||'(đã xóa)'), role=()=>me()?.role||'';
const O=id=>S.orders.find(o=>o.id===id);
const RN={kh:'Khách hàng',ntk:'Nhà thiết kế',qtv:'Quản trị viên'}, admins=()=>S.users.filter(u=>u.role==='qtv').map(u=>u.id);
/* mã đơn và mã giao dịch: kho chung có nhiều người đặt cùng lúc nên dùng ngày kèm số ngẫu nhiên */
const rnd=()=>String(Math.floor(1e3+Math.random()*9e3)), dm=()=>{const d=new Date;return p2(d.getDate())+p2(d.getMonth()+1)};
const orderId=()=>'BL-'+(CL.on?dm()+rnd():String(S.seq++).padStart(3,'0')), payId=()=>'GD'+(CL.on?dm()+rnd():String(++S.gd).padStart(3,'0'));
const no=u=>u.no||u.id;
const note=(to,text,go='')=>[].concat(to).forEach(t=>S.notes.unshift({id:Date.now()+Math.random(),to:t,text,at:Date.now(),go,new:1,un:1}));
const log=text=>S.logs.unshift({id:'l'+Date.now()+Math.random(),at:Date.now(),by:me()?.name||'Hệ thống',text});

/* tính toán nghiệp vụ */
const paidSum=o=>o.pays.reduce((a,p)=>a+p.amount,0);
const spent=id=>S.orders.filter(o=>o.customer===id).reduce((a,o)=>a+paidSum(o),0), isVip=id=>spent(id)>=S.cfg.vip;
const val=o=>o.total+(o.extra||0), feeOf=o=>o.fee??Math.round(val(o)*S.cfg.phi/100);
const due=(o,t)=>t==='coc'?o.coc-o.paid.coc:t==='sua'?S.cfg.phisua-o.paid.sua:o.total-o.coc-o.paid.conlai;
const selling=p=>p.status==='Đang bán'&&U(p.designer)?.status==='Đang hoạt động';
/* gói combo của website và cách tính ưu đãi: lấy mức cao hơn giữa combo và V.I.P, không cộng dồn */
const doneN=id=>S.orders.filter(o=>o.customer===id&&o.status==='Hoàn thành').length;
const net=p=>Math.round(p.price*(100-(p.off||0))/100);
const needText=c=>c.need?.vip?`dành cho khách V.I.P (đã chi từ ${vnd(S.cfg.vip)})`:c.need?.done?`cần ${c.need.done} đơn đã hoàn thành`:'';
const allowed=(c,id)=>!c.need||(c.need.vip?isVip(id):doneN(id)>=c.need.done);
const discount=(p,id)=>{const v=isVip(id)?S.cfg.giam:0,c=p.off||0,pct=Math.max(v,c);return {pct,amt:Math.round(p.price*pct/100),label:c>=v?`Ưu đãi ${p.name} ${pct}%`:`Ưu đãi V.I.P ${pct}%`}};
/* hồ sơ mẫu có sẵn để trang chủ không trống, không ai đăng nhập được; người đăng ký thật xếp lên trước */
const sample=u=>u?.pw==='mau';
const active=()=>S.users.filter(u=>u.role==='ntk'&&u.status==='Đang hoạt động').sort((a,b)=>sample(a)-sample(b));
const shown=()=>S.designs.filter(d=>d.status==='Công khai'&&U(d.designer)?.status==='Đang hoạt động');
const fromPrice=id=>Math.min(...S.packs.filter(p=>p.designer===id&&selling(p)).map(p=>p.price));
const rating=id=>{const r=S.orders.filter(o=>o.designer===id&&o.review&&!o.review.hide).map(o=>o.review.rate);return r.length?(r.reduce((a,b)=>a+b)/r.length).toFixed(1).replace('.',','):''};
const balance=id=>S.orders.filter(o=>o.designer===id&&o.status==='Hoàn thành').reduce((a,o)=>a+val(o)-feeOf(o),0)-S.outs.filter(x=>x.ntk===id&&x.status!=='Từ chối').reduce((a,x)=>a+x.amount,0);
const late=o=>o.status==='Chờ xác nhận'&&Date.now()-o.sent>DAY;
const doing=o=>!['Hoàn thành','Đã hủy'].includes(o.status);
/* đã bàn giao file và không còn yêu cầu bổ sung nào đang chờ */
const handed=o=>o.files.length>0&&!o.lack;
const stName=o=>o.status==='Chờ thanh toán'&&o.full?(handed(o)?'Chờ khách nhận file':o.lack?'Chờ bổ sung file':'Chờ bàn giao file'):o.status==='Chờ khách chọn'&&o.refund?'Chờ hoàn cọc':o.status;

/* thông báo nhỏ, hộp thoại */
const av=u=>u?.photo?`<img class="av" src="${E(u.photo)}" alt="">`:`<span class="av" aria-hidden="true">${E((u?.name||'?').trim().split(/\s+/).slice(-2).map(w=>w[0]).join('').toUpperCase())}</span>`;
function toast(t,bad){const d=document.createElement('div');if(bad)d.className='bad';d.textContent=t;const b=$('#toast');b.append(d);while(b.children.length>2)b.firstChild.remove();setTimeout(()=>d.remove(),4200)}
function close_(){$$('dialog').forEach(d=>{d.close();d.remove()})}
function modal(title,body,sm){close_();const d=document.createElement('dialog');if(sm)d.className='sm';d.innerHTML=`<div class="hd"><h2>${title}</h2><button class="x" data-do="close" aria-label="Đóng">×</button></div><div class="bd">${body}</div>`;document.body.append(d);d.addEventListener('close',()=>d.remove());d.showModal()}
let askFn;
const ask=(title,text,fn,yes='Đồng ý',field)=>{askFn=fn;modal(title,`<form data-form="ask" class="stk"><p>${text}</p>${field?`<label class="f">${field}<textarea id="ask-text" name="text" required></textarea></label>`:''}<div class="row"><button type="button" class="btn l" data-do="close">Quay lại</button><button class="btn">${yes}</button></div></form>`,1)};

/* mật khẩu chỉ lưu dạng đã băm, không lưu chữ gốc */
async function hash(pw,id){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id+'|'+pw));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch{let h=5381;for(const c of id+'|'+pw)h=(h*33^c.charCodeAt())>>>0;return 'x'+h}}
const pwOk=async(u,pw)=>u.pw===await hash(pw,u.id);
/* tài khoản quản trị viên cố định: ở đây chỉ có dấu vân tay của email và mật khẩu, không có chữ gốc */
const QTV={mail:'1c6c173ee353e8aac254708b6ea7ebabaaf74d213c8cc672250c541d760a3681',key:'d234dcd0bd8b1f492c3c39ba6b31949c8a86a5504eb9f45c3c89906c59147cd9'};
async function mark_(t){try{const c=new TextEncoder(),k=await crypto.subtle.importKey('raw',c.encode(t),'PBKDF2',false,['deriveBits']),b=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:c.encode('brandlab-qtv'),iterations:310000},k,256);return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch{return ''}}
const admMail=async m=>await mark_('mail|'+m.toLowerCase())===QTV.mail, admOk=async(m,p)=>await mark_(m.toLowerCase()+'|'+p)===QTV.key;
/* OTP mô phỏng: hiện mã ngay trên màn hình vì bản đồ án không gửi được email hay SMS */
let otp;
function askOtp(to,fn){otp={code:String(Math.floor(1e5+Math.random()*9e5)),end:Date.now()+3e5,fn};modal('Xác thực OTP',`<form data-form="otp" class="stk"><p>Nhập mã 6 số gửi đến <b>${E(to)}</b>. Mã có hiệu lực 5 phút.</p><p class="nt">Bản đồ án không gửi email. Mã của bạn: <b>${otp.code}</b></p><label class="f">Mã OTP<input id="otp-code" name="code" inputmode="numeric" maxlength="6" required autocomplete="off"></label><p class="err" role="alert"></p><button class="btn">Xác nhận</button></form>`,1)}

/* tệp: ảnh hiển thị được thu nhỏ; tệp gốc cất trong kho của trình duyệt (IndexedDB) */
const shrink=(f,max=900)=>new Promise((ok,no)=>{const r=new FileReader();r.onerror=no;r.onload=()=>{const i=new Image();i.onerror=no;i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.max(1,i.width*k);c.height=Math.max(1,i.height*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);ok(c.toDataURL('image/webp',.82))};i.src=r.result};r.readAsDataURL(f)});
const idb=(mode,fn)=>new Promise((ok,no)=>{const q=indexedDB.open('brandlab-files',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onerror=()=>no(q.error);q.onsuccess=()=>{const t=q.result.transaction('f',mode),r=fn(t.objectStore('f'));t.oncomplete=()=>{q.result.close();ok(r.result)};t.onerror=t.onabort=()=>no(t.error)}});
const IM={};
const putImg=async data=>{if(CL.on){const k=cid('im');await putBlob(k,data);IM[k]=data;return {ik:k}}const k='im-'+Date.now()+Math.random();try{await idb('readwrite',s=>s.put(data,k));IM[k]=data;return {ik:k}}catch{return {img:data}}};
const loadImgs=async()=>{const r=IDBKeyRange.bound('im-','im-\uffff'),k=await idb('readonly',s=>s.getAllKeys(r)),v=await idb('readonly',s=>s.getAll(r));k.forEach((x,i)=>IM[x]=v[i]);return k.length};
const gsOf=d=>d.gs||[d.g]; // mọi ảnh của một đợt thiết kế
const okFile=(f,ext)=>{const e=f.name.split('.').pop().toLowerCase();if(!ext.includes(e)){toast(`Tệp "${f.name}" không đúng định dạng. Chỉ nhận: ${ext.join(', ')}.`,1);return false}if(f.size>(CL.on?Math.min(5,S.cfg.mb):S.cfg.mb)*1048576){toast(`Tệp "${f.name}" vượt quá ${CL.on?Math.min(5,S.cfg.mb):S.cfg.mb} MB.`,1);return false}return true};
const dl=window.claude?.use?window.claude.use('downloads').catch(()=>null):null;
async function download(name,blob){
 if(dl){
  const d=await Promise.race([dl,new Promise(r=>setTimeout(r,6000,null))]);
  if(!d)return toast('Trình xem này không cho tải tệp. Hãy mở file website trên máy để tải.',1);
  try{await d.save({filename:name,data:blob});toast('Đã lưu '+name)}catch{toast('Chưa lưu tệp '+name,1)}
  return;
 }
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);toast('Đang tải '+name);
}
async function getFile(f){
 if(f.key){try{const b=await fileOf(f.key);if(b)return download(f.name,b)}catch{}return toast(CL.on?'Chưa tải được tệp này, bạn thử lại sau.':'Tệp này không còn trong trình duyệt.',1)}
 const [W,H]=f.cv?[1190,1684]:[1600,1200],svg=(f.cv?cvSvg(U(f.cv)):f.fo?foSvg(f.fo):pic({k:f.art})).replace('class="pic"',`width="${W}" height="${H}"`);
 if(f.name.endsWith('.svg'))return download(f.name,new Blob([svg],{type:'image/svg+xml'}));
 const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(i,0,0);c.toBlob(b=>download(f.name,b),'image/png')};i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}
const csv=(name,rows)=>download(name,new Blob(['\ufeff'+rows.map(r=>r.map(c=>{c=String(c);if(/^[=+\-@]/.test(c)&&isNaN(c))c="'"+c;return `"${c.replace(/"/g,'""')}"`}).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
