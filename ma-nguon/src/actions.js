/* ===== 6. THAO TÁC (nút có data-do="ten" sẽ gọi X.ten) ===== */
const revise=(o,t)=>{o.used++;o.fbs.push({by:o.customer,text:`Đợt ${o.drafts.length}: ${t}`,at:Date.now()});o.status='Đang phác thảo';note(o.designer,`Khách yêu cầu sửa đơn #${o.id}: ${t}`,'orders-'+o.id);log(`Yêu cầu sửa đơn #${o.id}, lượt ${o.used}`)};
function cancel(o,amt,why){if(amt>0)o.pays.push({code:payId(),type:'hoan',text:'Hoàn tiền cho khách',amount:-amt,at:Date.now(),method:'Chuyển khoản'});o.status='Đã hủy';o.cancel=why;delete o.refund;note([o.customer,o.designer],`Đơn #${o.id} đã hủy: ${why}`,'orders-'+o.id);log(`Hủy đơn #${o.id}: ${why}`)}
const keep=()=>{if($('#o-name'))ui.f={mail:$('#o-mail').value,name:$('#o-name').value,desc:$('#o-desc').value}};
const keepUp=()=>{const f=$('[data-form=upload]');if(!f)return;const d=new FormData(f);ui.up.ms=d.getAll('mock');ui.up.f={...ui.up.f,...Object.fromEntries(['title','desc','tags','style','topic','note','pack'].map(k=>[k,d.get(k)]))}};
const MAXI=12,MAXF=8;
/* danh sách ảnh và tệp đang chọn trong hộp đăng tải */
const dlist=()=>{const b=$('#dprev');if(!b)return;const {imgs,files}=ui.dl,x=(w,i,t)=>`<button type="button" class="del" data-do="ddel" data-w="${w}" data-i="${i}" aria-label="Bỏ ${E(t)}">×</button>`;
 b.innerHTML=(imgs.length||files.length?`<p class="mute" role="status">Đã chọn ${imgs.length} ảnh${files.length?`, ${files.length} tệp`:''}. Chọn tiếp để thêm.</p>`:'')+(imgs.length?`<div class="pv">${imgs.map((g,i)=>`<div><div class="wm">${pic(g,'Ảnh '+(i+1))}</div>${x('imgs',i,'ảnh '+(i+1))}</div>`).join('')}</div>`:'')+files.map((f,i)=>`<div class="fl"><span>${E(f.name)}</span>${x('files',i,f.name)}</div>`).join('');$('[data-form=draft] .err').textContent=''};
/* CV và portfolio đang chọn trong form đăng ký */
const regList=()=>{for(const [w,id] of [['cv','reg-cvl'],['folio','reg-fol']]){const b=$('#'+id);if(b)b.innerHTML=ui.reg[w].map((f,i)=>`<div class="fl"><span>${E(f.name)}</span><button type="button" class="del" data-do="rdel" data-w="${w}" data-i="${i}" aria-label="Bỏ ${E(f.name)}">×</button></div>`).join('')}};
const hlist=()=>{const h=$('#hlist');if(h)h.innerHTML=ui.hf.map((f,i)=>`<div class="fl"><span>${E(f.name)}</span><button type="button" class="del" data-do="hdel" data-i="${i}" aria-label="Bỏ ${E(f.name)}">×</button></div>`).join('')};
const pack=id=>S.packs.find(x=>x.id===id), dsg=id=>S.designs.find(x=>x.id===id), oGo=o=>'orders-'+o.id;
const X={
 eye:(e,b)=>{const i=b.previousElementSibling,on=i.type==='password',t=on?'Ẩn mật khẩu':'Hiện mật khẩu';i.type=on?'text':'password';b.innerHTML=ic(on?'eyeoff':'eye');b.title=t;b.setAttribute('aria-label',t);i.focus();i.setSelectionRange(i.value.length,i.value.length)},
 close:()=>close_(),retry:()=>location.reload(),go:e=>go(e.h),
 guide:()=>modal('Cách dùng BrandLab',`<ol style="margin:0;padding-left:22px;display:grid;gap:9px"><li><b>Khách hàng:</b> bấm Đăng ký, chọn vai trò Khách hàng, tạo tài khoản.</li><li><b>Nhà thiết kế:</b> bấm Đăng ký, chọn vai trò Nhà thiết kế, nộp CV và portfolio. Tài khoản nhận được đơn sau khi quản trị viên duyệt.</li><li><b>Quản trị viên:</b> đăng nhập bằng tài khoản quản trị, vào Tài khoản nhà thiết kế để duyệt hồ sơ.</li><li><b>Khách hàng:</b> vào Đặt đơn hàng, chọn nhà thiết kế vừa được duyệt, chọn gói, điền thông tin rồi đặt cọc.</li><li><b>Nhà thiết kế:</b> vào Trạng thái đơn hàng, bấm Nhận đơn, rồi Đăng tải bản thiết kế.</li><li><b>Khách hàng:</b> gửi feedback để sửa hoặc duyệt thiết kế, sau đó thanh toán phần còn lại.</li><li><b>Nhà thiết kế:</b> tải file gốc lên.</li><li><b>Khách hàng:</b> tải file, bấm hoàn tất đơn, rồi viết đánh giá.</li></ol><p class="nt" style="display:block">${CL.on?'<b>Mẹo:</b> mỗi người dùng một máy, hoặc một người mở nhiều tab, mỗi tab đăng nhập một tài khoản. Các máy tự cập nhật cho nhau. ':'<b>Mẹo:</b> mở website ở nhiều tab của cùng một trình duyệt, mỗi tab đăng nhập một tài khoản, các tab tự cập nhật cho nhau.'} Thanh toán và mã OTP là mô phỏng. ${CL.on?'Tài khoản và đơn hàng dùng chung cho mọi máy.':'Tài khoản và đơn hàng chỉ nằm trong trình duyệt bạn đang dùng.'}</p>`),
 reset:()=>ask('Khôi phục dữ liệu mẫu','Mọi tài khoản đã đăng ký, đơn hàng và thay đổi trên trình duyệt này sẽ mất. Dữ liệu quay về như ban đầu.',()=>{S=upgrade(seed());ui.atts=[];ui.f=null;ui.up={g:{k:'xaydung'},v:0};done('Đã khôi phục dữ liệu mẫu','home')},'Khôi phục'),
 menu:e=>{
  const m=$('#menu'),k=e.m;if(m.dataset.o===k&&m.innerHTML){m.innerHTML='';return}m.dataset.o=k;
  if(k==='u'){m.innerHTML=`<div class="menu" style="max-width:270px">${MORE[role()].map(([h,t])=>`<a href="#${h}">${t} ${bn(h)}</a>`).join('')}<button data-do="out">Đăng xuất</button></div>`;return}
  const L=S.notes.filter(n=>n.to===ses).slice(0,20);
  m.innerHTML=`<div class="menu">${L.map(n=>`<a class="${n.new?'new':''}" href="#${E(n.go||'home')}">${E(n.text)}<small>${time(n.at)}</small></a>`).join('')||'<p style="padding:14px">Chưa có thông báo.</p>'}</div>`;
  S.notes.forEach(n=>{if(n.to===ses){n.un??=n.new?1:0;delete n.new}});save();$('.bell .n')?.remove();
 },
 out:()=>{log('Đăng xuất');save();blank();setSes('');go('home');toast('Đã đăng xuất')},
 search:()=>{ui.lim=PAGE;$('#sug').innerHTML='';$('#grid').innerHTML=grid()},
 sug:e=>{ui.q=e.t;ui.lim=PAGE;ui.sty.clear();ui.top.clear();ui.price='';if(at()[0]==='home')render();else go('home');scrollTo(0,0)},
 more:()=>{ui.lim+=PAGE;$('#grid').innerHTML=grid()},
 clear:()=>{ui.q='';ui.lim=PAGE;ui.sty.clear();ui.top.clear();ui.price='';render()},
 set:e=>{ui[e.k]=e.v;ui.mi=0;ui.v='';render()},
 /* khách hàng */
 fav:e=>{const u=me();if(!u){toast('Đăng nhập để lưu mẫu bạn thích');return go('login')}const i=u.favs.indexOf(e.id);i<0?u.favs.push(e.id):u.favs.splice(i,1);save();render();toast(i<0?'Đã lưu mẫu vào mục yêu thích':'Đã bỏ lưu mẫu')},
 talk:e=>{if(role()!=='kh'){toast('Đăng nhập tài khoản khách hàng để liên hệ');return go('login')}let c=S.chats.find(x=>x.kh===ses&&x.ntk===e.d);if(!c){c={id:'c'+Date.now()+rnd(),kh:ses,kn:me().name,ntk:e.d,msgs:[],read:{}};S.chats.push(c);save()}if(e.t)ui.after=()=>{const i=$('#chat-text');if(i)i.value=`Chào bạn, mình quan tâm mẫu "${e.t}".`};go('contact-'+c.id)},
 buy:e=>{if(role()!=='kh'){toast('Đăng nhập tài khoản khách hàng để đặt dịch vụ');return go('login')}ui.od=e.d||ui.od;if(e.p||e.d!==undefined){ui.op=e.p||e.s||'';const sp=pack(ui.op);if(sp)ui.pt=sp.type}ui.ot='';if(e.t)ui.f={...ui.f,desc:`Mình thích phong cách của mẫu "${e.t}". `};go(e.p?'order-info':'order')},
 rules:()=>modal('Quy định giao dịch',`<p style="white-space:pre-line">${E(S.cfg.rules)}</p>`),
 unatt:e=>{keep();ui.atts.splice(e.i,1);render()},
 forgot:()=>modal('Quên mật khẩu',`<form data-form="forgot" class="stk"><p>Nhập ${CL.on?'email':'email hoặc số điện thoại'} đã đăng ký để nhận liên kết khôi phục.</p>${inp('fg-id',CL.on?'Email':'Email hoặc số điện thoại')}<p class="err" role="alert"></p><button class="btn">Gửi liên kết</button></form>`,1),
 fglink:e=>{if(Date.now()>+e.t)return toast('Liên kết đã hết hạn 15 phút',1);modal('Đặt mật khẩu mới',`<form data-form="fgset" data-id="${e.id}" class="stk">${inp('fg-pw','Mật khẩu mới (từ 6 ký tự)','type="password" autocomplete="off"')}${inp('fg-pw2','Xác nhận mật khẩu mới','type="password" autocomplete="off"')}<p class="err" role="alert"></p><button class="btn">Lưu mật khẩu</button></form>`,1)},
 pay:e=>{ /* thanh toán mô phỏng, không có tiền thật */
  const o=O(e.id),t=e.t,n=due(o,t),T={coc:'Đặt cọc',sua:'Phí lượt sửa thêm',conlai:'Thanh toán phần còn lại'}[t];
  modal(`${T}, đơn #${o.id}`,`<div class="two eq"><div class="box" style="background:var(--bg);box-shadow:none"><h3>Chi tiết thanh toán</h3><dl class="m"><dt>Khách hàng</dt><dd>${nm(o.customer)}</dd><dt>Nhà thiết kế</dt><dd>${nm(o.designer)}</dd><dt>Dự án</dt><dd>${E(o.project)}</dd><dt>Tổng giá trị</dt><dd>${vnd(o.total)}</dd><dt>Đã thanh toán</dt><dd>${vnd(o.paid.coc+o.paid.conlai)}</dd></dl><div class="box deep" style="padding:12px 14px"><div class="row sb"><b>Cần thanh toán</b><b>${vnd(n)}</b></div></div><p class="mute">${t==='conlai'?'Sau khi thanh toán đủ, nhà thiết kế sẽ bàn giao file gốc không watermark.':t==='coc'?'Sau khi nhận đủ cọc, đơn được gửi cho nhà thiết kế.':'Sau khi nhận đủ phí, yêu cầu sửa được gửi cho nhà thiết kế.'}</p></div>
  <form data-form="pay" data-id="${o.id}" data-t="${t}" class="stk"><h3>Phương thức thanh toán</h3><div class="chips">${['Chuyển khoản QR','Thẻ ngân hàng','Ví điện tử'].map((m,i)=>`<button type="button" data-do="way" data-m="${m}" aria-pressed="${!i}">${m}</button>`).join('')}</div><input type="hidden" id="pay-way" name="way" value="Chuyển khoản QR"><div id="way"><div class="qr">${qr()}</div><p style="text-align:center;font-size:14px;margin-top:8px">${E(S.cfg.bank)}, ${E(S.cfg.stk)}<br>Nội dung: <b>BRANDLAB ${o.id.replace('-','')}</b></p></div><p class="nt" style="font-size:14px">Bản đồ án: không có tiền thật nào được chuyển.</p><label class="f">Số tiền mô phỏng đã chuyển (đ)<input id="pay-amt" name="amt" type="number" min="1000" max="${n}" required value="${n}"></label><div class="row"><button type="button" class="btn l" data-do="close">Hủy</button><button class="btn">Xác nhận đã thanh toán</button></div></form></div>`);
 },
 way:(e,b)=>{$$('[data-do=way]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#pay-way').value=e.m;$('#way').hidden=e.m!=='Chuyển khoản QR'},
 drop:e=>ask('Hủy đơn','Đơn chưa đặt cọc nên sẽ hủy ngay.',()=>{cancel(O(e.id),0,'khách hủy trước khi đặt cọc');done('Đã hủy đơn')},'Hủy đơn'),
 swap:e=>{const o=O(e.id),L=active().filter(u=>u.id!==o.designer);modal('Đổi nhà thiết kế',`<form data-form="swap" data-id="${o.id}" class="stk"><p>Tiền cọc ${vnd(o.paid.coc)} và gói đã chọn được giữ nguyên.</p><label class="f">Nhà thiết kế mới<select id="sw" name="d">${opts(L.map(u=>[u.id,`${u.name}, ${u.spec}${role()==='qtv'&&sample(u)?' (hồ sơ mẫu)':''}`]))}</select></label><button class="btn" ${L.length?'':'disabled'}>Gửi lại đơn</button></form>`,1)},
 refund:e=>ask('Yêu cầu hoàn cọc',`Quản trị viên sẽ chuyển lại ${vnd(paidSum(O(e.id)))} và đơn chuyển sang Đã hủy.`,()=>{const o=O(e.id);o.status='Chờ khách chọn';o.refund=1;note(admins(),`Khách yêu cầu hoàn cọc đơn #${o.id}`,oGo(o));log(`Yêu cầu hoàn cọc đơn #${o.id}`);done('Đã gửi yêu cầu hoàn cọc')},'Gửi yêu cầu'),
 refunded:e=>ask('Xác nhận đã hoàn cọc','Ghi nhận bạn đã chuyển khoản lại cho khách. Đơn sẽ chuyển sang Đã hủy.',()=>{const o=O(e.id);cancel(o,paidSum(o),'đã hoàn cọc cho khách');done('Đã ghi nhận hoàn cọc')}),
 pick:e=>{const n=+e.n,G=gsOf(O(e.id).drafts.find(x=>x.n===n)).length;ask('Xác nhận duyệt thiết kế',`Bạn chắc chắn chốt bản thiết kế <b>Đợt ${n}</b>${G>1?` <span style="white-space:nowrap">(gồm cả ${G} ảnh)</span>`:''}?</p><p>Sau khi duyệt, đơn chuyển sang bước thanh toán và bạn không gửi yêu cầu sửa được nữa.`,()=>{const o=O(e.id);o.drafts.forEach(x=>x.pick=x.n===n);o.status='Chờ thanh toán';note(o.designer,`Khách đã duyệt bản Đợt ${n} của đơn #${o.id}`,oGo(o));log(`Duyệt thiết kế Đợt ${n} đơn #${o.id}`);done('Đã duyệt thiết kế, mời bạn thanh toán phần còn lại')},'Duyệt thiết kế')},
 gal:e=>{const o=O(e.id),d=o.drafts.find(x=>x.n==e.n),G=gsOf(d),i=(+e.i+G.length)%G.length,b=(k,t)=>`<button type="button" class="btn l" data-do="gal" data-id="${o.id}" data-n="${d.n}" data-i="${i+k}">${t}</button>`;modal(`Đợt ${d.n}${G.length>1?`, ảnh ${i+1} / ${G.length}`:''}`,`<div class="wm big">${pic(G[i],`Đợt ${d.n}, ảnh ${i+1}`)}</div>${G.length>1?`<div class="row" style="justify-content:center">${b(-1,'Ảnh trước')}${b(1,'Ảnh sau')}</div>`:''}`)},
 dget:e=>getFile(O(e.id).drafts.find(x=>x.n==e.n).files[e.i]),
 done:e=>{const o=O(e.id);o.fee=feeOf(o);o.status='Hoàn thành';o.done=Date.now();note(o.designer,`Đơn #${o.id} hoàn thành, thực lãnh ${vnd(val(o)-o.fee)}`,'revenue');log(`Hoàn thành đơn #${o.id}`);done('Đơn đã hoàn tất','reviews-'+o.id)},
 lack:e=>ask('Yêu cầu bổ sung file','File đã nhận vẫn được giữ lại. Nhà thiết kế sẽ gửi thêm file bổ sung.',t=>{const o=O(e.id);o.lack=t;(o.lacks??=[]).push(t);note(o.designer,`Khách báo file đơn #${o.id} thiếu hoặc sai`,oGo(o));done('Đã gửi yêu cầu bổ sung')},'Gửi yêu cầu','File thiếu hoặc sai ở đâu?'),
 get:e=>getFile(O(e.id)[e.w][e.i]),
 claim:e=>ask('Gửi khiếu nại',`Về đơn #${E(e.id)}. Quản trị viên sẽ xem và trả lời bạn.`,t=>{S.claims.unshift({id:Date.now()*1e3+ +rnd().slice(1),order:e.id,by:ses,text:t,at:Date.now(),status:'Đang xử lý',reply:''});note(admins(),`Khiếu nại mới về đơn #${e.id}`,'reviews');done('Đã gửi khiếu nại')},'Gửi','Nội dung'),
 bill:e=>{const o=O(e.id);modal(`Hóa đơn điện tử #${o.id}`,`<div id="bill" class="stk"><p class="nt">Hóa đơn mẫu của bản đồ án, không có giá trị kế toán.</p><dl class="m"><dt>Bên bán</dt><dd>BrandLab</dd><dt>Khách hàng</dt><dd>${nm(o.customer)}</dd><dt>Dự án</dt><dd>${E(o.project)}</dd><dt>Gói dịch vụ</dt><dd>${E(o.pack.name)}</dd><dt>Đơn giá</dt><dd>${vnd(o.pack.price)}</dd>${o.disc?`<dt>Ưu đãi</dt><dd>-${vnd(o.disc)}</dd>`:''}${o.extra?`<dt>Phí sửa thêm</dt><dd>${vnd(o.extra)}</dd>`:''}<dt>Tổng cộng</dt><dd>${vnd(val(o))}</dd><dt>Đã thanh toán</dt><dd>${vnd(paidSum(o))}</dd></dl></div><button class="btn" data-do="billdl" data-id="${o.id}">Tải hóa đơn</button>`,1)},
 billdl:e=>download(`hoa-don-${e.id}.html`,new Blob([`<!DOCTYPE html><html lang="vi"><meta charset="utf-8"><title>Hóa đơn ${e.id}</title><style>body{font:16px/1.6 sans-serif;max-width:600px;margin:40px auto}dl{display:grid;grid-template-columns:auto 1fr;gap:8px 20px}dd{margin:0;text-align:right;font-weight:600}</style><h1>Hóa đơn #${e.id}</h1>${$('#bill').innerHTML}</html>`],{type:'text/html'})),
 rate:e=>{ui.rate=+e.n;$$('[data-do=rate]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n<=ui.rate))},
 rtag:(e,b)=>{const h=ui.tags.has(e.t);h?ui.tags.delete(e.t):ui.tags.add(e.t);b.setAttribute('aria-pressed',!h)},
 /* nhà thiết kế */
 take:e=>{const o=O(e.id);if(late(o))return toast('Đơn đã quá 24 giờ, khách đang chọn hướng xử lý khác.',1);o.status='Đang phác thảo';note(o.customer,`${me().name} đã nhận đơn #${o.id} và đang phác thảo`,oGo(o));log(`Nhận đơn #${o.id}`);done('Đã nhận đơn')},
 deny:e=>ask('Từ chối đơn','Khách sẽ được đổi nhà thiết kế khác hoặc hoàn cọc.',t=>{const o=O(e.id);o.status='Chờ khách chọn';o.need='Nhà thiết kế từ chối: '+t.replace(/[.\s]*$/,'.');note(o.customer,`Đơn #${o.id} bị từ chối, mời bạn chọn hướng xử lý`,oGo(o));log(`Từ chối đơn #${o.id}`);done('Đã từ chối đơn')},'Từ chối đơn','Lý do'),
 draft:e=>{
  const o=O(e.id),n=o.drafts.length,more=o.status==='Chờ duyệt';ui.dl={imgs:[],files:[]};
  modal(more?'Đăng thêm thiết kế':'Đăng tải bản thiết kế',`<form data-form="draft" data-id="${o.id}" class="stk"><label class="drop">${ic('up',30)}<b>Chọn hoặc kéo thả nhiều ảnh, nhiều tệp</b><span>Ảnh: .jpg, .png, .webp (tối đa ${MAXI} ảnh)</span><span>Tệp kèm: .pdf, .ai, .psd, .zip (tối đa ${MAXF} tệp, ${S.cfg.mb} MB mỗi tệp)</span><input type="file" id="dr-file" multiple accept=".jpg,.jpeg,.png,.webp,.pdf,.ai,.psd,.zip" data-file="draft"></label><div id="dprev" class="stk"></div><button type="button" class="btn l" data-do="dsample" data-id="${o.id}">Dùng bản mẫu có sẵn</button>${more?`<label class="f">Đăng vào<select id="dr-to" name="to">${opts([['add',`Đợt ${n} (bổ sung ảnh cho đợt này)`],['new',`Đợt ${n+1} (tạo đợt mới)`]])}</select></label>`:''}<label class="f">Ghi chú<input id="dr-note" name="note" maxlength="120" ${more?'placeholder="Không bắt buộc"':`required value="${['Bản phác thảo sơ bộ','Chỉnh sửa màu sắc','Bản hoàn thiện'][n]||'Bản chỉnh sửa'}"`}></label><p class="err" role="alert"></p><button class="btn">Gửi cho khách</button></form>`,1)},
 dsample:e=>{if(ui.dl.imgs.length>=MAXI)return toast(`Mỗi lần đăng tối đa ${MAXI} ảnh.`,1);const o=O(e.id),a=Object.keys(ART);o.k=o.k||a[S.orders.indexOf(o)%a.length];ui.dl.imgs.push({k:o.k,v:['nhap','mau',''][(Math.min(o.drafts.length,2)+ui.dl.imgs.length)%3]});dlist()},
 ddel:e=>{ui.dl[e.w].splice(e.i,1);dlist()},
 hdel:e=>{ui.hf.splice(e.i,1);hlist()},
 files:e=>{ui.full=ui.full===e.id?'':e.id;render()},
 hand:e=>{const o=O(e.id);ui.hf=o.lack?[]:[...(o.drafts.find(d=>d.pick)?.files||[])];modal(o.lack?'Gửi file bổ sung':'Bàn giao file gốc',`<form data-form="hand" data-id="${o.id}" class="stk">${o.lack?`<p>Khách yêu cầu: ${E(o.lack)}</p><p class="mute">Chỉ cần gửi file còn thiếu hoặc file sửa lại. ${o.files.length?`${o.files.length} file đã gửi trước đó vẫn giữ nguyên.`:''}</p>`:''}<label class="drop">${ic('up',30)}<b>Chọn các file gốc</b><span>.ai, .psd, .png, .jpg, .svg, .pdf, .zip, tối đa ${S.cfg.mb} MB mỗi tệp</span><input type="file" id="hd-file" multiple accept=".ai,.psd,.png,.jpg,.jpeg,.svg,.pdf,.zip" data-file="hand"></label><button type="button" class="btn l" data-do="hsample" data-id="${o.id}">Dùng file mẫu</button><div id="hlist" class="stk"></div><p class="err" role="alert"></p><button class="btn">${o.lack?'Gửi bổ sung cho khách':'Bàn giao cho khách'}</button></form>`,1);hlist()},
 hsample:e=>{const o=O(e.id),k=o.drafts.find(d=>d.pick)?.g.k||o.k||'caphe';ui.hf=[{name:`logo-${k}.svg`,art:k},{name:`logo-${k}.png`,art:k}];hlist()},
 view:e=>{keepUp();ui.up.v=+e.i;render()},
 upnew:()=>{ui.up={g:{k:'xaydung'},v:0};render()},
 edit:e=>{const d=dsg(e.id);ui.up={id:d.id,g:{...d.g},v:0,f:{...d},ms:[...d.mocks]};go('upload')},
 deld:e=>ask('Xóa mẫu thiết kế','Mẫu sẽ bị xóa khỏi website và không khôi phục được.',()=>{S.designs=S.designs.filter(d=>d.id!==e.id);done('Đã xóa mẫu')},'Xóa mẫu'),
 pk:e=>{const p=pack(e.id),q=p?.next||p||{};modal(p?'Sửa gói dịch vụ':'Thêm gói dịch vụ',`<form data-form="pk" data-id="${p?.id||''}" class="stk">${p?.status==='Đang bán'?'<p class="nt">Bản cũ vẫn bán cho đến khi bản mới được duyệt.</p>':''}<label class="f">Tên gói<input id="pk-name" name="name" required maxlength="60" value="${E(q.name||'')}"></label><label class="f">Dịch vụ<select id="pk-type" name="type">${opts(['Thiết kế logo','Bộ nhận diện thương hiệu'],q.type)}</select></label><div class="two eq"><label class="f">Giá (đ)<input id="pk-price" name="price" type="number" min="100000" step="1000" required value="${q.price||''}"></label><label class="f">Thời gian (ngày)<input id="pk-days" name="days" type="number" min="1" max="120" required value="${q.days||''}"></label></div><label class="f">Hạng mục bàn giao, mỗi dòng một mục<textarea id="pk-items" name="items" required>${E((q.items||[]).join('\n'))}</textarea></label><button class="btn">Gửi duyệt</button></form>`,1)},
 pkoff:e=>ask('Ngừng bán gói','Gói sẽ ẩn khỏi website. Các đơn đã đặt vẫn giữ nguyên.',()=>{const p=pack(e.id);p.status='Ngừng bán';if(role()==='qtv')note(p.designer,`Gói "${p.name}" đã bị ngừng bán`,'packages');log(`Ngừng bán gói "${p.name}"`);done('Đã ngừng bán gói')},'Ngừng bán'),
 cb:e=>{const c=S.combos.find(x=>x.id===e.id);modal('Sửa gói ưu đãi',`<form data-form="cb" data-id="${c.id}" class="stk"><label class="f">Tên gói<input id="cb-name" name="name" required maxlength="60" value="${E(c.name)}"></label><div class="two eq"><label class="f">Giá gốc (đ)<input id="cb-price" name="price" type="number" min="100000" step="1000" required value="${c.price}"></label><label class="f">Giảm (%)<input id="cb-off" name="off" type="number" min="0" max="90" required value="${c.off}"></label><label class="f">Thời gian (ngày)<input id="cb-days" name="days" type="number" min="1" max="120" required value="${c.days}"></label></div><label class="f">Hạng mục bàn giao, mỗi dòng một mục<textarea id="cb-items" name="items" required>${E(c.items.join('\n'))}</textarea></label><button class="btn">Lưu gói</button></form>`,1)},
 cbtog:e=>{const c=S.combos.find(x=>x.id===e.id);c.status=c.status==='Đang bán'?'Ngừng bán':'Đang bán';log(`${c.status} gói ưu đãi "${c.name}"`);done(c.status==='Đang bán'?'Gói đã bán lại':'Đã ngừng bán gói')},
 csv:e=>{const R=report(e.a);csv(`bao-cao-brandlab-${ui.from}-${ui.to}.csv`,[['Mã đơn','Dự án','Khách hàng','Nhà thiết kế','Ngày','Trạng thái','Giá trị (đ)','Phí nền tảng (đ)','Thực lãnh (đ)'],...R.L.map(o=>{const d=o.status==='Hoàn thành';return [o.id,o.project,U(o.customer)?.name||'',U(o.designer)?.name||'',day(o.done||o.created),stName(o),val(o),d?feeOf(o):0,d?val(o)-feeOf(o):0]})])},
 print:()=>print(),
 /* quản trị viên */
 pkok:e=>{const p=pack(e.id);if(p.next){Object.assign(p,p.next);delete p.next}p.status='Đang bán';p.reason='';note(p.designer,`Gói "${p.name}" đã được duyệt và đang bán`,'packages');log(`Duyệt gói "${p.name}"`);done('Đã duyệt gói')},
 pkno:e=>ask('Từ chối gói','Nhà thiết kế sẽ nhận được lý do để chỉnh sửa.',t=>{const p=pack(e.id);if(p.next)delete p.next;else p.status='Bị từ chối';p.reason=t;note(p.designer,`Gói "${p.name}" bị từ chối: ${t}`,'packages');log(`Từ chối gói "${p.name}": ${t}`);done('Đã từ chối gói')},'Từ chối','Lý do'),
 user:e=>{const u=U(e.id),k=u.role==='kh',L=S.orders.filter(o=>o[k?'customer':'designer']===u.id),c=S.claims.filter(x=>k?x.by===u.id:O(x.order)?.designer===u.id);modal(E(u.name),`<form data-form="uedit" data-id="${u.id}" class="stk" novalidate><div class="row">${av(u)} ${tag(u.status)} <span class="mute">ID: ${no(u)}, tạo ngày ${day(u.created)}</span></div>${u.lockReason&&u.status==='Tạm khóa'?`<p class="nt wa">Lý do khóa: ${E(u.lockReason)}</p>`:''}<div class="two eq">${inp('ue-name','Họ tên',`value="${E(u.name)}"`)}${inp('ue-mail','Email',`type="email" value="${E(u.email)}" ${CL.on?'readonly':''}`)}${inp('ue-phone','Số điện thoại',`maxlength="10" value="${E(u.phone)}"`)}${k?'':inp('ue-spec','Chuyên môn',`value="${E(u.spec)}"`)}</div>${k?'':`<p>${E(u.bio)}</p>${u.ask?`<p class="nt wa">Đã yêu cầu bổ sung: ${E(u.ask)}</p>`:''}${dossier(u,'xem')}`}<p class="err" role="alert"></p><h3>Lịch sử đơn (${L.length}), khiếu nại (${c.length})</h3><div class="fb">${L.map(o=>`<div class="row sb"><span>#${o.id} ${E(o.project)}</span>${tag(stName(o))}</div>`).join('')||'<span class="mute">Chưa có đơn hàng.</span>'}</div><div class="row">${u.status==='Chờ duyệt'?`<button type="button" class="btn g" data-do="uok" data-id="${u.id}">Duyệt hồ sơ</button><button type="button" class="btn l" data-do="uask" data-id="${u.id}">Yêu cầu bổ sung hồ sơ</button>`:''}<button class="btn">Lưu thông tin</button><button type="button" class="btn r" data-do="udel" data-id="${u.id}" ${L.length?'disabled':''}>Xóa tài khoản</button></div>${L.length?'<p class="mute">Tài khoản đã có đơn hàng chỉ khóa được, không xóa, để giữ lịch sử giao dịch.</p>':''}</form>`);hydrate($('dialog'))},
 udel:e=>ask('Xóa tài khoản','Tài khoản và các mẫu, gói của người này sẽ bị xóa, không khôi phục được.',()=>{const n=U(e.id).name;S.users=S.users.filter(u=>u.id!==e.id);S.designs=S.designs.filter(d=>d.designer!==e.id);S.packs=S.packs.filter(d=>d.designer!==e.id);S.chats=S.chats.filter(c=>c.kh!==e.id&&c.ntk!==e.id);log(`Xóa tài khoản ${n}`);done('Đã xóa tài khoản')},'Xóa tài khoản'),
 uok:e=>{const u=U(e.id),miss=[!u.cv&&'CV',!u.folio?.length&&'portfolio'].filter(Boolean),fn=()=>{u.status='Đang hoạt động';delete u.ask;note(u.id,'Hồ sơ nhà thiết kế của bạn đã được duyệt','home');log(`Duyệt hồ sơ ${u.name}`);done('Đã duyệt hồ sơ và báo cho nhà thiết kế')};miss.length?ask('Duyệt hồ sơ còn thiếu',`${E(u.name)} chưa nộp ${miss.join(' và ')}. Bạn vẫn muốn duyệt?`,fn,'Vẫn duyệt'):fn()},
 uask:e=>ask('Yêu cầu bổ sung hồ sơ','Ứng viên sẽ nhận được nội dung này và nộp thêm trong trang Hồ sơ cá nhân.',t=>{const u=U(e.id);u.ask=t;note(u.id,'Quản trị viên yêu cầu bổ sung hồ sơ: '+t,'account');log(`Yêu cầu ${u.name} bổ sung hồ sơ: ${t}`);done('Đã gửi yêu cầu bổ sung')},'Gửi yêu cầu','Cần bổ sung gì?'),
 fview:e=>viewFile(e),
 fget:e=>getFile(uFile(U(e.id),e.w,+(e.i||0))),
 fdel:e=>ask('Xóa tệp','Tệp sẽ bị gỡ khỏi hồ sơ của bạn.',()=>{const u=me();if(e.w==='cv')u.cv=null;else u.folio.splice(+e.i,1);done('Đã xóa tệp')},'Xóa'),
 rdel:e=>{ui.reg[e.w].splice(+e.i,1);regList()},
 unlock:e=>{const u=U(e.id);u.status='Đang hoạt động';delete u.lockReason;note(u.id,'Tài khoản của bạn đã được mở khóa','home');log(`Mở khóa ${u.name}`);done('Đã mở khóa tài khoản')},
 lock:e=>{const u=U(e.id),k=u.role==='kh',L=S.orders.filter(o=>doing(o)&&o[k?'customer':'designer']===u.id);modal(`Khóa tài khoản ${E(u.name)}`,`<form data-form="lock" data-id="${u.id}" class="stk"><p>${k?'Khách sẽ không đặt được đơn mới.':'Các gói và mẫu của nhà thiết kế sẽ ẩn khỏi website.'}</p><label class="f">Lý do khóa<textarea id="lk" name="text" required></textarea></label>${L.length?`<h3>Đơn đang làm dở (${L.length})</h3>${L.map(o=>`<div class="box" style="background:var(--bg);box-shadow:none"><b>#${o.id} ${E(o.project)}</b><span class="mute">${stName(o)}, khách đã trả ${vnd(paidSum(o))}</span><label class="f">Hướng xử lý<select id="lk-${o.id}" name="x-${o.id}">${opts([['keep','Cho làm tiếp đơn này'],['cancel',k?'Hủy đơn, hoàn tiền theo mức bên dưới':'Dừng, để khách đổi nhà thiết kế hoặc hoàn cọc']])}</select></label>${k?`<label class="f">Hoàn lại nếu hủy (%)<input id="lp-${o.id}" name="p-${o.id}" type="number" min="0" max="100" value="100"></label>`:''}</div>`).join('')}`:'<p class="mute">Không có đơn nào đang làm dở.</p>'}<button class="btn">Khóa tài khoản</button></form>`,1)},
 mv:e=>{ui.mi+=+e.n;ui.v='';render()},mview:e=>{ui.v=e.m==='Logo'?'':e.m;render()},
 mok:e=>{const d=dsg(e.id);d.status='Công khai';d.reason='';ui.v='';note(d.designer,`Mẫu "${d.title}" đã được duyệt và hiển thị công khai`,'design-'+d.id);log(`Duyệt mẫu "${d.title}"`);done('Đã duyệt mẫu, khách hàng nhìn thấy ngay')},
 mno:e=>ask('Nhận xét và từ chối mẫu','Nhà thiết kế sẽ nhận được nhận xét để sửa và gửi lại.',t=>{const d=dsg(e.id);d.status='Bị từ chối';d.reason=t;ui.v='';note(d.designer,`Mẫu "${d.title}" cần chỉnh sửa: ${t}`,'home');log(`Từ chối mẫu "${d.title}": ${t}`);done('Đã gửi nhận xét')},'Gửi nhận xét','Lý do'),
 hide:e=>{const r=O(e.id).review;r.hide=!r.hide;log(`${r.hide?'Ẩn':'Hiện'} đánh giá đơn #${e.id}`);done(r.hide?'Đã ẩn đánh giá':'Đã hiện lại đánh giá')},
 solve:e=>ask('Trả lời khiếu nại','Khách sẽ nhận được câu trả lời và khiếu nại được đóng.',t=>{const c=S.claims.find(x=>x.id==e.id);c.status='Đã xử lý';c.reply=t;note(c.by,`Khiếu nại đơn #${c.order} đã xử lý: ${t}`,'orders-'+c.order);log(`Xử lý khiếu nại đơn #${c.order}`);done('Đã đóng khiếu nại')},'Gửi và đóng','Câu trả lời'),
 outok:e=>{const x=S.outs.find(a=>a.id==e.id);x.status='Đã chi trả';note(x.ntk,`Yêu cầu rút ${vnd(x.amount)} đã được chi trả`,'revenue');log(`Chi trả ${vnd(x.amount)} cho ${U(x.ntk)?.name}`);done('Đã ghi nhận chi trả')},
 outno:e=>ask('Từ chối rút tiền','Số tiền sẽ trả lại số dư của nhà thiết kế.',t=>{const x=S.outs.find(a=>a.id==e.id);x.status='Từ chối';x.reason=t;note(x.ntk,`Yêu cầu rút ${vnd(x.amount)} bị từ chối: ${t}`,'revenue');log(`Từ chối rút tiền của ${U(x.ntk)?.name}`);done('Đã từ chối yêu cầu')},'Từ chối','Lý do'),
 catdel:e=>ask('Xóa mục phân loại',`Xóa "${E(S[e.k][e.i])}" khỏi bộ lọc. Các mẫu đã đăng không bị xóa.`,()=>{ui[e.k].delete(S[e.k][e.i]);S[e.k].splice(e.i,1);done('Đã xóa mục')},'Xóa'),
 backup:()=>download(`brandlab-sao-luu-${iso(Date.now())}.json`,new Blob([JSON.stringify(S,(k,v)=>v?.ik&&IM[v.ik]?{img:IM[v.ik]}:v)],{type:'application/json'})),
};

/* ===== 7. BIỂU MẪU (form có data-form="ten" sẽ gọi FM.ten) ===== */
const mailOk=s=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s),telOk=s=>/^\d{10}$/.test(s);
const taken=(m,t,not)=>S.users.some(u=>u.id!==not&&(u.email.toLowerCase()===m.toLowerCase()||u.phone===t));
const bad=(f,t)=>{$('.err',f).textContent=t};
const byLogin=k=>S.users.find(u=>u.email.toLowerCase()===k||u.phone===k);
/* báo cho cả nhà thiết kế lẫn quản trị viên */
const newOrder=o=>{note(o.designer,`Đơn mới #${o.id} từ ${me().name}, hãy phản hồi trong 24 giờ`,oGo(o));note(admins(),`Đơn mới #${o.id}: ${me().name} đặt ${nm_(o.designer)} làm "${o.project}"`,oGo(o))};
const nm_=id=>U(id)?.name||'nhà thiết kế';
const hello=u=>note(admins(),u.role==='ntk'?`${u.name} gửi hồ sơ nhà thiết kế, chờ duyệt`:`Khách hàng mới: ${u.name} vừa đăng ký`,u.role==='ntk'?'designers':'customers');
const enter=u=>{blank();setSes(u.id);log('Đăng nhập');save();close_();toast('Xin chào '+u.name);go('home')};
const FM={
 ask:d=>{const f=askFn,t=String(d.get('text')||'').trim();if(d.has('text')&&!t)return toast('Bạn chưa nhập nội dung.',1);close_();f(t)},
 otp:(d,f)=>{if(Date.now()>otp.end)return bad(f,'Mã đã hết hạn. Hãy đóng hộp này và gửi lại.');if(d.get('code').trim()!==otp.code)return bad(f,'Mã OTP chưa đúng, bạn kiểm tra lại.');otp.fn()},
 login:async(d,f)=>{const k=d.get('login-id').trim().toLowerCase(),u=byLogin(k);if(!mailOk(k)&&!telOk(k))return bad(f,'Nhập đúng email hoặc số điện thoại 10 chữ số.');const pw=d.get('login-pw');if(CL.on)return CF.login(k,pw,f);if(mailOk(k)&&await admOk(k,pw)){const a=U(admins()[0]);a.email=k;return enter(a)}if(!u||!await pwOk(u,pw))return bad(f,'Email, số điện thoại hoặc mật khẩu chưa đúng.');u.role==='kh'?enter(u):askOtp(u.email,()=>enter(u))},
 register:async(d,f)=>{
  const r=f.dataset.r,n=d.get('reg-name').trim(),m=d.get('reg-mail').trim(),t=d.get('reg-phone').trim(),p=d.get('reg-pw');
  if(!n)return bad(f,'Bạn chưa nhập họ tên.');if(!mailOk(m))return bad(f,'Email chưa đúng định dạng.');if(!telOk(t))return bad(f,'Số điện thoại phải gồm 10 chữ số.');if(taken(m,t)||await admMail(m))return bad(f,'Email hoặc số điện thoại này đã được đăng ký.');if(p.length<6)return bad(f,'Mật khẩu cần từ 6 ký tự.');if(p!==d.get('reg-pw2'))return bad(f,'Hai mật khẩu chưa giống nhau.');if(r==='ntk'){if(!ui.reg.cv.length)return bad(f,'Bạn chưa đính kèm CV.');if(!ui.reg.folio.length)return bad(f,'Bạn chưa đính kèm portfolio, cần ít nhất 1 tệp.')}bad(f,'');
  askOtp(m,async()=>{if(CL.on)return CF.register({role:r,name:n,email:m.toLowerCase(),phone:t,status:r==='ntk'?'Chờ duyệt':'Đang hoạt động',created:Date.now(),bio:'',spec:r==='ntk'?d.get('reg-spec').trim():'',favs:[]},p);let id;do id=(r==='kh'?'1':'2')+String(Math.floor(1e6+Math.random()*9e6));while(U(id));const u={id,role:r,name:n,email:m,phone:t,pw:await hash(p,id),status:r==='ntk'?'Chờ duyệt':'Đang hoạt động',created:Date.now(),bio:'',spec:'',favs:[]};if(r==='ntk'){u.spec=d.get('reg-spec').trim();const cv=[],fo=[];await store(ui.reg.cv,CVX,cv);await store(ui.reg.folio,FOX,fo);u.cv=cv[0]||null;u.folio=fo;ui.reg={cv:[],folio:[]}}S.users.push(u);hello(u);enter(u)});
 },
 forgot:async(d,f)=>{const k=d.get('fg-id').trim().toLowerCase(),u=byLogin(k);if(CL.on)return CF.forgot(k,f);if(u?.role==='qtv'||await admMail(k))return bad(f,'Tài khoản này không khôi phục ở đây được, bạn liên hệ nhóm phụ trách website.');if(!u||sample(u))return bad(f,'Không tìm thấy tài khoản với thông tin này.');modal('Đã gửi liên kết khôi phục',`<p>Liên kết có hiệu lực 15 phút.</p><p class="nt">Bản đồ án không gửi email, bạn bấm trực tiếp ở đây.</p><button class="btn" data-do="fglink" data-id="${u.id}" data-t="${Date.now()+9e5}">Mở liên kết khôi phục</button>`,1)},
 fgset:async(d,f)=>{const p=d.get('fg-pw');if(p.length<6)return bad(f,'Mật khẩu cần từ 6 ký tự.');if(p!==d.get('fg-pw2'))return bad(f,'Hai mật khẩu chưa giống nhau.');U(f.dataset.id).pw=await hash(p,f.dataset.id);done('Đã đặt mật khẩu mới, mời bạn đăng nhập','login')},
 profile:(d,f)=>{const u=me(),m=u.role==='qtv'?u.email:d.get('ac-mail').trim(),t=d.get('ac-phone').trim(),n=d.get('ac-name').trim();if(!n||!mailOk(m)||!telOk(t))return bad(f,'Kiểm tra lại họ tên, email và số điện thoại 10 chữ số.');if(taken(m,t,u.id))return bad(f,'Email hoặc số điện thoại đã có người dùng.');Object.assign(u,{name:n,email:m,phone:t});if(u.role==='ntk')Object.assign(u,{spec:d.get('ac-spec').trim(),bio:d.get('ac-bio').trim()});else u.addr=d.get('ac-addr').trim();done('Đã lưu hồ sơ')},
 pw:async(d,f)=>{const u=me(),p=d.get('pw-new');if(CL.on){if(p.length<6)return bad(f,'Mật khẩu mới cần từ 6 ký tự.');if(p!==d.get('pw-new2'))return bad(f,'Hai mật khẩu mới chưa giống nhau.');return CF.pw(d.get('pw-old'),p,f)}if(!await pwOk(u,d.get('pw-old')))return bad(f,'Mật khẩu cũ chưa đúng.');if(p.length<6)return bad(f,'Mật khẩu mới cần từ 6 ký tự.');if(p!==d.get('pw-new2'))return bad(f,'Hai mật khẩu mới chưa giống nhau.');u.pw=await hash(p,u.id);log('Đổi mật khẩu');done('Đã đổi mật khẩu')},
 order:d=>{
  const c=S.combos.find(x=>x.id===ui.op),p=c?{...c,designer:ui.od}:pack(ui.op);if(!p||(c?c.status!=='Đang bán'||!allowed(c,ses)||U(ui.od)?.status!=='Đang hoạt động':!selling(p)))return toast('Gói này hiện không đặt được, bạn chọn gói khác nhé.',1);
  const disc=discount(p,ses).amt,total=p.price-disc,id=orderId();
  S.orders.push({id,customer:ses,kn:me().name,designer:p.designer,pack:{id:p.id,name:p.name,type:p.type,days:p.days,price:p.price},project:d.get('name').trim(),desc:d.get('desc').trim(),email:d.get('mail'),atts:ui.atts,disc,total,coc:Math.round(total*S.cfg.coc/100),created:Date.now(),sent:Date.now(),status:'Chờ đặt cọc',drafts:[],fbs:[],used:0,pays:[],paid:{coc:0,sua:0,conlai:0},files:[],review:null});
  ui.atts=[];ui.f=null;ui.op=ui.ot='';log(`Tạo đơn #${id}`);const o=O(id);
  if(!o.coc){o.status='Chờ xác nhận';newOrder(o)}else ui.after=()=>X.pay({id,t:'coc'});
  done('Đã tạo đơn #'+id,'orders-'+id);
 },
 pay:(d,f)=>{
  const o=O(f.dataset.id),t=f.dataset.t,n=due(o,t),a=Math.min(Math.round(+d.get('amt')),n);if(!(a>0))return;
  o.paid[t]+=a;if(t==='sua')o.extra=(o.extra||0)+a;
  o.pays.push({code:payId(),type:t,text:{coc:'Đặt cọc',sua:'Phí lượt sửa thêm',conlai:'Thanh toán phần còn lại'}[t],amount:a,at:Date.now(),method:d.get('way')});log(`Nhận ${vnd(a)} cho đơn #${o.id}`);
  if(a<n){save();render();X.pay({id:o.id,t});return toast(`Chưa đủ tiền, còn thiếu ${vnd(n-a)}`,1)}
  if(t==='coc'){o.status='Chờ xác nhận';o.sent=Date.now();newOrder(o);done('Đã nhận đủ cọc, đơn được gửi cho nhà thiết kế')}
  else if(t==='sua'){o.paid.sua=0;revise(o,o.wait);delete o.wait;done('Đã nhận phí, yêu cầu sửa được gửi đi')}
  else{o.full=1;note(o.designer,`Đơn #${o.id} đã thanh toán đủ, hãy bàn giao file gốc`,oGo(o));done('Đã nhận đủ tiền, nhà thiết kế sẽ bàn giao file gốc')}
 },
 revise:(d,f)=>{const o=O(f.dataset.id),t=d.get('text').trim();if(!t)return;if(o.used<S.cfg.luot||!S.cfg.phisua){revise(o,t);return done(`Đã gửi feedback, còn ${Math.max(0,S.cfg.luot-o.used)} lượt sửa miễn phí`)}o.wait=t;save();ask('Đã hết lượt sửa miễn phí',`Lượt sửa thêm có phí ${vnd(S.cfg.phisua)}. Nếu không đồng ý, bạn vẫn duyệt được bản hiện tại.`,()=>X.pay({id:o.id,t:'sua'}),'Đồng ý trả phí')},
 fb:(d,f)=>{const o=O(f.dataset.id),t=d.get('text').trim();if(!t)return;o.fbs.push({by:ses,text:t,at:Date.now()});note([o.customer,o.designer],`Quản trị viên phản hồi về đơn #${o.id}`,oGo(o));done('Đã gửi phản hồi')},
 draft:async(d,f)=>{
  let o=O(f.dataset.id);const {imgs,files}=ui.dl,add=o.status==='Chờ duyệt'&&d.get('to')==='add',txt=d.get('note').trim(),btn=$('button:not([type])',f);
  if(!imgs.length)return bad(f,files.length?'Cần thêm ít nhất 1 ảnh để khách xem trước.':'Bạn chưa chọn ảnh nào.');
  btn.disabled=true;btn.textContent='Đang tải lên...';
  let gs;const fl=[];try{gs=await Promise.all(imgs.map(g=>g.k?{k:g.k,v:g.v}:putImg(g.img)))}catch{btn.disabled=false;btn.textContent='Gửi cho khách';return bad(f,'Chưa tải ảnh lên được, bạn kiểm tra mạng rồi bấm gửi lại.')}await store(files,['pdf','ai','psd','zip'],fl);o=O(f.dataset.id);
  const last=o.drafts.at(-1),what=`${gs.length} ảnh${fl.length?`, ${fl.length} tệp`:''}`;
  if(add){last.gs=[...gsOf(last),...gs];last.files=[...(last.files||[]),...fl];last.more=Date.now();if(txt)last.note+='. '+txt;note(o.customer,`${me().name} bổ sung ${what} vào Đợt ${last.n} của đơn #${o.id}`,oGo(o));log(`Bổ sung ${what} vào Đợt ${last.n} đơn #${o.id}`);return done(`Đã thêm ${what} vào Đợt ${last.n}`)}
  const n=o.drafts.length+1;o.drafts.push({n,g:gs[0],gs,files:fl,at:Date.now(),note:txt||'Bản thiết kế bổ sung',pick:false});o.status='Chờ duyệt';note(o.customer,`${me().name} vừa cập nhật bản thiết kế Đợt ${n} (${what}) cho đơn #${o.id}`,oGo(o));log(`Tải bản thiết kế Đợt ${n} đơn #${o.id}: ${what}`);done(`Đã gửi ${what}, hệ thống tự gắn watermark lên ảnh`);
 },
 hand:(d,f)=>{const o=O(f.dataset.id);if(!ui.hf.length)return bad(f,'Bạn chưa chọn file nào.');const r=o.lack?(o.lacks??=[o.lack]).length:0,at=Date.now(),n=ui.hf.length;o.files=[...o.files,...ui.hf.map(x=>({...x,r,at}))];ui.hf=[];delete o.lack;note(o.customer,r?`Nhà thiết kế đã gửi bổ sung ${n} file cho đơn #${o.id}, mời bạn kiểm tra`:`File gốc của đơn #${o.id} đã sẵn sàng, mời bạn kiểm tra`,oGo(o));log(r?`Bổ sung ${n} file lần ${r} đơn #${o.id}`:`Bàn giao file đơn #${o.id}`);done(r?`Đã gửi bổ sung ${n} file`:'Đã bàn giao file gốc')},
 swap:(d,f)=>{const o=O(f.dataset.id);o.designer=d.get('d');o.status='Chờ xác nhận';o.sent=Date.now();delete o.need;note(o.designer,`Đơn #${o.id} được chuyển cho bạn, hãy phản hồi trong 24 giờ`,oGo(o));if(role()==='qtv')note(o.customer,`Đơn #${o.id} được chuyển cho nhà thiết kế ${U(o.designer).name}`,oGo(o));log(`Đổi nhà thiết kế đơn #${o.id}`);done('Đã gửi đơn cho nhà thiết kế mới')},
 chat:(d,f)=>{const c=S.chats.find(x=>x.id===f.dataset.id),t=d.get('text').trim();if(!t)return;c.msgs.push({by:ses,text:t,at:Date.now()});c.read[ses]=c.msgs.length;save();render();$('#chat-text')?.focus()},
 review:(d,f)=>{const o=O(f.dataset.id);o.review={rate:ui.rate,text:d.get('text').trim(),tags:[...ui.tags],at:Date.now(),hide:false};note(o.designer,`${me().name} đánh giá ${ui.rate} sao cho đơn #${o.id}`,'designer-'+o.designer);if(ui.rate<=2)note(admins(),`Đánh giá ${ui.rate} sao ở đơn #${o.id}, cần liên hệ khách`,'reviews');ui.rate=5;ui.tags.clear();done('Cảm ơn bạn đã đánh giá')},
 upload:(d,f)=>{const m=d.getAll('mock');if(m.length<5)return bad(f,'Chọn ít nhất 5 chất liệu để khách dễ hình dung.');const g=k=>d.get(k).trim(),v={title:g('title'),desc:g('desc'),tags:g('tags'),style:g('style'),topic:g('topic'),note:g('note'),pack:d.get('pack')||'',mocks:m,g:ui.up.g,date:Date.now(),status:'Chờ duyệt'},o=dsg(ui.up.id);if(o)Object.assign(o,v,{rev:o.rev+1});else S.designs.push({id:'m'+Date.now()+rnd(),designer:ses,rev:0,reason:'',...v});note(admins(),`${me().name} gửi mẫu "${v.title}", chờ duyệt`,'moderation');ui.up={g:{k:'xaydung'},v:0};done('Đã gửi mẫu, chờ quản trị viên duyệt','home')},
 pk:(d,f)=>{const v={name:d.get('name').trim(),type:d.get('type'),price:+d.get('price'),days:+d.get('days'),items:d.get('items').split('\n').map(x=>x.trim()).filter(Boolean)},p=pack(f.dataset.id);if(p){p.reason='';if(p.status==='Đang bán')p.next=v;else Object.assign(p,v,{status:'Chờ duyệt'})}else S.packs.push({id:'g'+Date.now()+rnd(),designer:ses,status:'Chờ duyệt',reason:'',...v});note(admins(),`${me().name} gửi gói "${v.name}", chờ duyệt`,'packages');done('Đã gửi gói, chờ quản trị viên duyệt')},
 cb:(d,f)=>{const c=S.combos.find(x=>x.id===f.dataset.id);Object.assign(c,{name:d.get('name').trim(),price:+d.get('price'),off:Math.min(90,Math.max(0,+d.get('off'))),days:+d.get('days'),items:d.get('items').split('\n').map(x=>x.trim()).filter(Boolean)});log(`Sửa gói ưu đãi "${c.name}"`);done('Đã lưu gói ưu đãi')},
 out:d=>{const a=+d.get('amount');if(a>balance(ses))return toast('Số tiền vượt quá số dư rút được.',1);S.outs.push({id:Date.now()*1e3+ +rnd().slice(1),ntk:ses,amount:a,at:Date.now(),status:'Chờ duyệt',reason:''});note(admins(),`${me().name} yêu cầu rút ${vnd(a)}`,'payouts');done('Đã gửi yêu cầu rút tiền')},
 uedit:(d,f)=>{const u=U(f.dataset.id),m=d.get('ue-mail').trim(),t=d.get('ue-phone').trim(),n=d.get('ue-name').trim();if(!n||!mailOk(m)||!telOk(t))return bad(f,'Kiểm tra lại họ tên, email và số điện thoại.');if(taken(m,t,u.id))return bad(f,'Email hoặc số điện thoại đã có người dùng.');Object.assign(u,{name:n,email:m,phone:t});if(u.role==='ntk')u.spec=d.get('ue-spec').trim();note(u.id,'Quản trị viên đã cập nhật thông tin tài khoản của bạn','account');log(`Sửa thông tin ${u.name}`);done('Đã lưu thông tin')},
 lock:(d,f)=>{
  const u=U(f.dataset.id),t=d.get('text').trim();u.status='Tạm khóa';u.lockReason=t;note(u.id,'Tài khoản của bạn bị tạm khóa: '+t,'home');log(`Khóa tài khoản ${u.name}: ${t}`);
  S.orders.forEach(o=>{if(d.get('x-'+o.id)!=='cancel')return;
   if(u.role==='kh')cancel(o,Math.round(paidSum(o)*Math.min(100,Math.max(0,+d.get('p-'+o.id)))/100),'tài khoản khách bị khóa');
   else if(!paidSum(o))cancel(o,0,'nhà thiết kế bị khóa');
   else{o.status='Chờ khách chọn';o.need='Nhà thiết kế của đơn này đã ngừng hoạt động.';note(o.customer,`Đơn #${o.id} cần bạn chọn nhà thiết kế khác hoặc hoàn cọc`,oGo(o))}});
  done('Đã khóa tài khoản');
 },
 cfg:d=>{const c=S.cfg;['coc','phi','luot','phisua','vip','giam','mb'].forEach(k=>c[k]=Math.max(0,+d.get(k)||0));['bank','stk','chu','rules','banner'].forEach(k=>c[k]=d.get(k).trim());c.off=!!d.get('off');log('Thay đổi cấu hình hệ thống');done('Đã lưu cấu hình, áp dụng ngay')},
 cat:(d,f)=>{const t=d.get('text').trim(),a=S[f.dataset.k];if(!t||a.includes(t))return toast('Mục này đã có hoặc đang để trống.',1);a.push(t);done(`Đã thêm "${t}"`)},
};
/* chọn tệp (ô chọn tệp có data-file="ten" sẽ gọi FL.ten) */
const IMG=['jpg','jpeg','png','webp'];
const store=async(fs,ext,to)=>{for(const f of fs)if(okFile(f,ext)){const k=CL.on?cid('f'):'f'+Date.now()+Math.random();try{if(CL.on)await putBlob(k,await toData(f));else await idb('readwrite',s=>s.put(f,k));to.push({name:f.name,key:k,size:f.size})}catch{toast(CL.on?`Chưa gửi được tệp "${f.name}", bạn thử lại.`:'Trình duyệt không cho lưu tệp này.',1)}}};
const image=async(f,max,fn)=>{if(!okFile(f,IMG))return;let d;try{d=await shrink(f,max)}catch{return toast('Không đọc được ảnh này.',1)}fn(d)};
const sentDossier=()=>{const u=me();if(u.status==='Chờ duyệt'){delete u.ask;note(admins(),`${u.name} vừa cập nhật CV hoặc portfolio, chờ duyệt`,'designers')}};
const FL={
 att:async fs=>{keep();await store(fs,['jpg','jpeg','png','pdf','ai','psd'],ui.atts);keep();render()},
 hand:async fs=>{await store(fs,['ai','psd','png','jpg','jpeg','svg','pdf','zip'],ui.hf);hlist()},
 logo:([f])=>image(f,CL.on?700:900,d=>{keepUp();ui.up.g={img:d};ui.up.v=0;render()}),
 draft:async fs=>{const L=ui.dl;let over=0;for(const f of fs){if(!okFile(f,[...IMG,'pdf','ai','psd','zip']))continue;const im=IMG.includes(f.name.split('.').pop().toLowerCase());if(im?L.imgs.length>=MAXI:L.files.length>=MAXF){over=1;continue}if(im){try{L.imgs.push({img:await shrink(f,1200),name:f.name})}catch{toast(`Không đọc được ảnh "${f.name}".`,1)}}else L.files.push(f)}if(over)toast(`Mỗi lần đăng tối đa ${MAXI} ảnh và ${MAXF} tệp.`,1);if(ui.dl===L)dlist()},
 regcv:([f])=>{if(okFile(f,CVX)){ui.reg.cv=[f];regList()}},
 regfo:fs=>{for(const f of fs){if(ui.reg.folio.length>=FOLIOMAX){toast(`Portfolio tối đa ${FOLIOMAX} tệp.`,1);break}if(okFile(f,FOX))ui.reg.folio.push(f)}regList()},
 cv:async([f])=>{const a=[];await store([f],CVX,a);if(a[0]){me().cv=a[0];sentDossier();done('Đã cập nhật CV')}},
 folio:async fs=>{const u=me(),a=[],left=FOLIOMAX-(u.folio??=[]).length;if(fs.length>left)toast(`Portfolio tối đa ${FOLIOMAX} tệp.`,1);await store(fs.slice(0,Math.max(0,left)),FOX,a);if(a.length){me().folio.push(...a);sentDossier();done(`Đã thêm ${a.length} tệp vào portfolio`)}},
 photo:([f])=>image(f,160,d=>{me().photo=d;done('Đã đổi ảnh đại diện')}),
 qr:([f])=>image(f,500,d=>{S.cfg.qr=d;log('Đăng tải mã QR mới');done('Đã đổi mã QR')}),
 back:async([f])=>{let s;try{s=JSON.parse(await f.text());if(s?.v!==1||!Array.isArray(s.users)||!Array.isArray(s.orders))throw 0}catch{return toast('Tệp này không phải bản sao lưu của BrandLab.',1)}ask('Phục hồi dữ liệu','Dữ liệu hiện tại sẽ được thay bằng bản sao lưu này.',async()=>{const out=async g=>g?.img?putImg(g.img):g;for(const o of s.orders)for(const d of o.drafts){d.g=await out(d.g);if(d.gs)d.gs=await Promise.all(d.gs.map(out))}S=upgrade(s);log('Phục hồi dữ liệu từ bản sao lưu');done('Đã phục hồi dữ liệu')},'Phục hồi')},
};

/* ===== 8. LẮNG NGHE NGƯỜI DÙNG ===== */
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]');
 if(b){e.preventDefault();if(!b.disabled)X[b.dataset.do](b.dataset,b);return}
 if(!e.target.closest('.menu')||e.target.closest('.menu a')){const m=$('#menu');if(m)m.innerHTML=''}
 if(!e.target.closest('.find')){const s=$('#sug');if(s)s.innerHTML=''}
});
document.addEventListener('submit',e=>{const f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();FM[f.dataset.form](new FormData(f),f)});
document.addEventListener('focusin',e=>{if(e.target.id==='q'&&!ui.q)$('#sug').innerHTML=`<div class="sug"><b>Các từ khóa phổ biến</b>${HOT.map(t=>`<button data-do="sug" data-t="${t}">${t}</button>`).join('')}</div>`});
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.id==='q'){ui.q=t.value;ui.lim=PAGE;$('#sug').innerHTML='';$('#grid').innerHTML=grid()}
 else if(/^o-(name|desc|mail)$/.test(t.id))keep();
 else if(t.dataset.q&&!e.isComposing){ui[t.dataset.q]=t.value;const p=t.selectionStart;render();const n=$('#'+t.id);n.focus();n.setSelectionRange(p,p)}
});
document.addEventListener('compositionend',e=>{if(e.target.dataset?.q)e.target.dispatchEvent(new Event('input',{bubbles:true}))});
document.addEventListener('keydown',e=>{if(e.target.id==='q'&&e.key==='Enter')X.search();if(e.key==='Escape'){const m=$('#menu'),s=$('#sug');if(m)m.innerHTML='';if(s)s.innerHTML=''}});
document.addEventListener('change',e=>{
 const t=e.target,k=t.dataset.ch;
 if(t.dataset.ck||t.id==='price')ui.lim=PAGE;
 if(t.dataset.ck){t.checked?ui[t.dataset.ck].add(t.value):ui[t.dataset.ck].delete(t.value);$('#grid').innerHTML=grid()}
 else if(t.id==='price'){ui.price=t.value;$('#grid').innerHTML=grid()}
 else if(t.dataset.file){const f=[...t.files];if(f.length)FL[t.dataset.file](f);t.value=''}
 else if(k&&t.value){if(k==='art'){keepUp();ui.up.g={k:t.value};ui.up.v=0}else{keep();ui[k]=t.value;if(k==='od'||k==='ot')ui.op=''}render()}
});
for(const n of ['dragover','dragleave','drop'])document.addEventListener(n,e=>e.target.closest?.('.drop')?.classList.toggle('on',n==='dragover'));
addEventListener('hashchange',()=>{close_();render()});
/* đồng bộ giữa các tab: tab khác lưu dữ liệu thì tab này cập nhật ngay; đang gõ dở hoặc đang mở hộp thoại thì chờ xong */
const busy=()=>!!$('dialog')||/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||'')&&document.activeElement.type!=='checkbox'||$$('#app input,#app textarea').some(x=>!/checkbox|radio|file|hidden/.test(x.type)&&x.value!==x.defaultValue);
addEventListener('storage',e=>{
 if(CL.on||e.key!==KEY||!e.newValue)return;let s;try{s=JSON.parse(e.newValue)}catch{return}if(s?.v!==1)return;
 const old=new Set(S.notes.map(n=>n.id));S=upgrade(s);const fresh=S.notes.filter(n=>n.to===ses&&!old.has(n.id)).slice(0,2);
 (window.indexedDB?loadImgs().catch(()=>{}):Promise.resolve()).then(()=>{if(busy()){ui.stale=1;const h=$('#app header');if(h&&role())h.outerHTML=header(at()[0])}else render();fresh.forEach(n=>toast(n.text))});
});
setInterval(()=>{if(ui.stale&&!busy())render()},700);
/* tự đăng xuất sau 30 phút không thao tác */
let idle=Date.now();for(const n of ['pointerdown','keydown'])addEventListener(n,()=>idle=Date.now(),true);
setInterval(()=>{if(ses&&Date.now()-idle>18e5){setSes('');close_();render();toast('Phiên đăng nhập đã hết hạn, mời bạn đăng nhập lại')}},3e4);
/* giữ chữ đang gõ dở khi website được cập nhật bản mới */
const hot=window.claude?.hot;
document.addEventListener('input',()=>hot?.snapshot?.(()=>({od:ui.od,op:ui.op,f:$$('#app input,#app textarea').filter(x=>x.id&&!x.closest('.pwf')&&!/password|file|checkbox|search/.test(x.type)).map(x=>[x.id,x.value])})));
boot();
hot?.ready?.(d=>{if(d?.op){ui.od=d.od;ui.op=d.op;render()}d?.f?.forEach(([i,v])=>{const x=document.getElementById(i);if(x&&v)x.value=v})});
