/* ===== 2. DỮ LIỆU MẪU (tên người, đơn hàng, đánh giá đều là ví dụ) ===== */
const KEY='brandlab-demo-v1', DAY=864e5;
const ago=(n,h=10,m=0)=>{const d=new Date(Date.now()-n*DAY);d.setHours(h,m,0,0);return Math.min(+d,Date.now()-6e4)};
const STY=['Tối giản','Cổ điển','Hiện đại','Sang trọng','Vui nhộn','Mềm mại','Hình học','Thiên nhiên'];
const TOP=['Quán cà phê','Nhà hàng, đồ ăn','Tiệm hoa','Studio chụp ảnh','Thời trang','Công nghệ','Giáo dục','Làm đẹp','Nông sản','Thú cưng','Xây dựng'];
const ANAME={caphe:'Quán cà phê',garan:'Gà rán',hoa:'Tiệm hoa',studio:'Studio ảnh',nhahang:'Nhà hàng',thoitrang:'May đo',congnghe:'Công nghệ',giaoduc:'Đọc sách',spa:'Spa',nongsan:'Nông sản',banhmi:'Bánh mì',thucung:'Thú cưng',xaydung:'Xây dựng',tra:'Tiệm trà'};
function seed(){
 const A='12345678',D='12345670',K='12345669',F_='12345671',G='12345672',M='12345673',B='22345678',P='22345679',L='22345680',Q='22345681',N='22345684',C='32345678';
 const u=(id,role,name,mail,phone,x={})=>({id,role,name,email:mail+'@example.com',phone,status:'Đang hoạt động',created:ago(200),pw:'mau',bio:'',spec:'',favs:[],...x});
 const users=[
  u(A,'kh','Nguyễn Văn A','nguyenvana','0900000001',{favs:['m1','m5'],addr:'Thủ Đức, TP.HCM'}),
  u(D,'kh','Phạm Thị D','phamthid','0900000002'),
  u(K,'kh','Trần Minh K','tranminhk','0900000003'),
  u(F_,'kh','Vũ Thanh F','vuthanhf','0900000004'),
  u(G,'kh','Đặng Ngọc G','dangngocg','0900000005'),
  u(M,'kh','Lý Minh K','lyminhk','0900000006',{status:'Tạm khóa',lockReason:'Nhiều lần đặt đơn rồi bỏ'}),
  u(B,'ntk','Lê Văn B','levanb','0900000011',{spec:'Logo & Nhận diện',bio:'Sáu năm làm logo cho quán ăn, cửa hàng nhỏ và công ty mới mở. Tôi thích hình đơn giản, nhìn một lần là nhớ.'}),
  u(N,'ntk','Phong Designer','phong','0900000012',{spec:'Logo cổ điển',bio:'Chuyên phong cách retro, chữ vẽ và tông màu trầm cho quán cà phê, tiệm bánh, tiệm trà.'}),
  u(P,'ntk','Phạm Minh D','phamminhd','0900000013',{spec:'Bao bì & Ấn phẩm',bio:'Làm nhận diện đi kèm bao bì, hộp quà và ấn phẩm in cho thương hiệu làm đẹp và nông sản.'}),
  u(L,'ntk','Hoàng Lan E','hoanglane','0900000014',{spec:'UI/UX & Banner',status:'Chờ duyệt',created:ago(2),bio:'Sinh viên năm cuối ngành thiết kế đồ họa.'}),
  u(Q,'ntk','Đỗ Quốc H','doquoch','0900000015',{spec:'Thiết kế poster',status:'Tạm khóa',lockReason:'Trễ hạn nhiều đơn liên tiếp'}),
  u(C,'qtv','Quản trị viên','admin','0900000021')];
 const ds=(id,k,title,style,topic,designer,n,tags,desc,status='Công khai')=>({id,g:{k},title,style,topic,designer,date:ago(n),tags,desc,status,mocks:[...MOCKS],rev:0,note:'',reason:''});
 const designs=[
  ds('m1','caphe','Logo quán cà phê tone nâu trầm retro, quý phái','Cổ điển','Quán cà phê',N,40,'coffee cafe nâu sang trọng','Hạt cà phê đặt giữa vòng tia như nắng sớm, hai màu nâu trầm. Dùng tốt trên cốc giấy, con dấu và biển gỗ.'),
  ds('m2','nhahang','Logo nhà hàng sang chảnh màu vàng đồng','Sang trọng','Nhà hàng, đồ ăn',B,35,'nhà hàng sang chảnh fine dining','Chiếc lồng bàn vàng đồng trên nền xanh rêu đậm, chữ có chân thanh mảnh.'),
  ds('m3','garan','Logo gà rán giòn rụm, màu nổi','Vui nhộn','Nhà hàng, đồ ăn',B,28,'gà rán fastfood đồ ăn nhanh','Đùi gà mập mạp, đỏ và vàng tương phản mạnh để nhìn thấy từ bên kia đường.'),
  ds('m4','hoa','Logo tiệm hoa nhẹ nhàng, chữ viết tay','Mềm mại','Tiệm hoa',P,25,'tiệm hoa nhẹ nhàng flower','Bông hoa bảy cánh kèm chữ viết tay. Hợp với giấy gói, thiệp và tem dán.'),
  ds('m5','studio','Logo studio chụp ảnh, hình khẩu độ','Hiện đại','Studio chụp ảnh',B,22,'studio chụp ảnh photo camera','Lá khẩu ống kính ghép thành hình tròn, tâm cam làm điểm nhìn.'),
  ds('m6','thoitrang','Logo thương hiệu may đo tối giản','Tối giản','Thời trang',P,20,'thời trang quần áo fashion','Cây kim và sợi chỉ đỏ viết thành một nét liền.'),
  ds('m7','congnghe','Logo công ty công nghệ dạng nút mạng','Hình học','Công nghệ',B,18,'công nghệ app startup','Chữ N tạo từ hai nút nối nhau, dùng được làm biểu tượng ứng dụng.'),
  ds('m8','giaoduc','Logo trung tâm đọc sách cho trẻ','Vui nhộn','Giáo dục',P,16,'giáo dục trường học trẻ em sách','Mầm cây mọc lên từ trang sách mở.'),
  ds('m9','spa','Logo spa hoa sen tông tím','Mềm mại','Làm đẹp',P,14,'spa mỹ phẩm hoa sen làm đẹp','Hoa sen nhiều lớp cánh trong suốt, cảm giác thư giãn.'),
  ds('m10','nongsan','Logo nông sản sạch, đồi và mặt trời','Thiên nhiên','Nông sản',P,12,'nông sản rau organic','Đồi ruộng bậc thang dưới mặt trời, gói gọn trong hình tròn để in tem.'),
  ds('m11','banhmi','Logo tiệm bánh mì thủ công','Cổ điển','Nhà hàng, đồ ăn',N,10,'bánh mì bakery tiệm bánh','Ổ bánh mì khía bốn đường, màu nâu nướng ấm.'),
  ds('m12','tra','Logo tiệm trà chiều cổ điển','Cổ điển','Quán cà phê',N,8,'trà tea quán nước','Tách trà bốc khói với chiếc lá ở giữa.'),
  ds('m13','xaydung','Logo công ty xây dựng khối lập phương','Hình học','Xây dựng',B,3,'xây dựng kiến trúc','Khối lập phương ba mặt, dựng hình chắc chắn.','Chờ duyệt'),
  ds('m14','thucung','Logo cửa hàng thú cưng mèo đen','Vui nhộn','Thú cưng',P,1,'thú cưng mèo pet shop','Mặt mèo đen với đôi mắt vàng.','Chờ duyệt')];
 designs[12].note='Em đã chỉnh lại độ dày khối theo góp ý lần trước, nhờ quản trị viên xem giúp.';designs[12].rev=1;
 const LG='Thiết kế logo',BR='Bộ nhận diện thương hiệu';
 const pk=(id,designer,type,name,price,days,items,status='Đang bán')=>({id,designer,type,name,price,days,items,status,reason:''});
 const packs=[
  pk('g1',B,LG,'Gói Cơ Bản',900000,5,['2 phương án logo','File PNG, JPG','Hướng dẫn dùng màu']),
  pk('g2',B,LG,'Gói Chuyên Nghiệp',2000000,10,['4 phương án logo','File AI, PSD, PNG, JPG','Bản một màu và bản ngang, dọc','Ghép thử trên 6 chất liệu']),
  pk('g3',B,BR,'Gói Thương Hiệu Toàn Diện',5500000,21,['Logo và bộ quy chuẩn màu, chữ','Danh thiếp, phong bì, chữ ký email','Ảnh bìa mạng xã hội','Bản mềm sách hướng dẫn thương hiệu']),
  pk('g4',N,LG,'Gói Logo Retro',1500000,7,['3 phương án vẽ tay','File AI, PNG, JPG','Con dấu và tem dán']),
  pk('g5',N,BR,'Gói Nhận Diện Quán Nước',3600000,16,['Logo và menu','Cốc, túi, tem niêm phong','Biển hiệu mặt tiền']),
  pk('g6',P,LG,'Gói Logo Nhanh',650000,3,['1 phương án logo','File PNG nền trong']),
  pk('g7',P,LG,'Gói Logo Cao Cấp',2800000,12,['5 phương án logo','File AI, PSD, PNG, JPG','Ghép thử trên bao bì']),
  pk('g8',P,BR,'Gói Nhận Diện Cửa Hàng',4200000,18,['Logo, bảng màu, kiểu chữ','Hộp, túi, tem nhãn','Danh thiếp và thẻ thành viên']),
  pk('g9',P,BR,'Gói Bao Bì Quà Tết',3200000,14,['Hộp quà và túi giấy','Thiệp chúc','Tem niêm phong'],'Chờ duyệt'),
  pk('g10',Q,LG,'Gói Poster Kèm Logo',1200000,6,['Logo và 1 poster','File PNG, JPG'])];
 /* tạo đơn mẫu: n = số ngày trước, st = trạng thái, dr = các đợt thiết kế, r = đánh giá */
 let gd=0;const orders=[];
 const od=(cus,pid,project,k,n,st,x={})=>{
  const p=packs.find(a=>a.id===pid),disc=x.disc||0,total=p.price-disc,coc=Math.round(total*.3),id='BL-'+String(orders.length+1).padStart(3,'0');
  const o={id,customer:cus,designer:p.designer,pack:{id:p.id,name:p.name,type:p.type,days:p.days,price:p.price},project,desc:x.desc||'Logo rõ khi in nhỏ, có thêm bản một màu để làm con dấu.',email:users.find(a=>a.id===cus).email,atts:[],disc,total,coc,created:ago(n),sent:ago(n,10,20),status:st,drafts:[],fbs:[],used:x.used||0,pays:[],paid:{coc:0,sua:0,conlai:0},files:[],review:null,k};
  const pay=(t,a,at)=>{o.paid[t]+=a;o.pays.push({code:'GD'+String(++gd).padStart(3,'0'),type:t,text:{coc:'Đặt cọc 30%',conlai:'Thanh toán 70% còn lại'}[t],amount:a,at,method:'Chuyển khoản QR'})};
  pay('coc',coc,ago(n,10,20));
  (x.dr||[]).forEach((v,i,arr)=>o.drafts.push({n:i+1,g:{k,v},at:ago(Math.max(n-2-i*2,.02),9+i,30),note:['Bản phác thảo sơ bộ','Chỉnh sửa màu sắc','Bản hoàn thiện'][i],pick:i===arr.length-1&&['Chờ thanh toán','Hoàn thành'].includes(st)}));
  if(st==='Hoàn thành'){
   pay('conlai',total-coc,ago(Math.max(n-8,1),15));o.full=1;o.done=ago(Math.max(n-9,1),16);o.fee=Math.round(total*.1);
   o.files=[{name:'logo-'+k+'.svg',art:k},{name:'logo-'+k+'.png',art:k}];
   if(x.r)o.review={rate:x.r[0],text:x.r[1],tags:x.r[2]||[],at:ago(Math.max(n-10,.5),19),hide:false};
  }
  orders.push(o);return o;
 };
 const three=['nhap','mau',''],HT='Hoàn thành';
 od(D,'g1','Logo quán ăn sáng','garan',150,HT,{dr:three,r:[5,'Làm nhanh, trả lời tin nhắn kịp lúc. Logo in lên tạp dề rất rõ.',['Đúng tiến độ','Thiết kế đẹp']]});
 od(A,'g5','Nhận diện Mộc Rang','caphe',128,HT,{dr:three,r:[5,'Bộ cốc và biển hiệu ra đúng chất quán. Rất ưng tông nâu.',['Thiết kế đẹp','Hỗ trợ nhiệt tình']]});
 od(G,'g3','Nhận diện công ty Nodi','congnghe',101,HT,{dr:three,r:[5,'File bàn giao gọn, có sách hướng dẫn nên bên in làm đúng ngay lần đầu.',['Thiết kế đẹp']]});
 od(A,'g3','Nhận diện nhà hàng Bếp Vàng','nhahang',74,HT,{dr:three,r:[4,'Đẹp và đúng ý. Bản đầu hơi trễ một ngày.',['Thiết kế đẹp']]});
 od(F_,'g8','Nhận diện Đồi Xanh','nongsan',52,HT,{dr:three,r:[5,'Tem nhãn dễ đọc, khách nhận ra ngay ngoài chợ phiên.',['Đúng tiến độ','Thiết kế đẹp']]});
 od(K,'g2','Logo cửa hàng vật liệu','xaydung',44,HT,{dr:three,r:[2,'Logo ổn nhưng file AI bị thiếu lớp chữ, phải nhắn nhiều lần mới có.']});
 od(A,'g2','Logo studio Khung Sáng','studio',14,HT,{dr:three,disc:200000});
 const o8=od(A,'g2','Logo tiệm mèo','thucung',8,'Chờ duyệt',{dr:three,disc:200000,used:2});
 o8.fbs=[{by:A,text:'Đợt 1: Mắt mèo nên sáng hơn, tăng thêm màu.',at:ago(5,14,20)},{by:A,text:'Đợt 2: Đổi lại lông đen, giữ mắt vàng.',at:ago(3,10,15)}];
 od(G,'g2','Logo tiệm trà của mẹ','tra',0,'Chờ xác nhận',{desc:'Tiệm trà nhỏ bán buổi chiều, muốn cảm giác ấm và hơi xưa. Tránh màu đỏ tươi.'});
 od(F_,'g7','Logo spa An Nhiên','spa',4,'Đang phác thảo');
 od(G,'g8','Nhận diện tiệm Mây Hoa','hoa',9,'Chờ thanh toán',{dr:three,used:2});
 od(D,'g4','Logo lò bánh mì','banhmi',3,'Chờ khách chọn').need='Nhà thiết kế từ chối: đang kín lịch đến cuối tháng.';
 return {v:1,users,designs,packs,orders,gd,seq:13,sty:[...STY],top:[...TOP],
  chats:[
   {id:'c1',kh:A,ntk:B,read:{[A]:3,[B]:3},msgs:[{by:A,text:'Chào anh, em muốn làm logo cho tiệm mèo, phong cách vui một chút ạ.',at:ago(9,9,5)},{by:B,text:'Chào bạn, mình nhận được nhé. Bạn thích mèo thật hay mèo hoạt hình?',at:ago(9,9,30)},{by:A,text:'Mèo đơn giản, mắt vàng ạ. Em sẽ đặt Gói Chuyên Nghiệp.',at:ago(8,8,40)}]},
   {id:'c2',kh:G,ntk:B,read:{[G]:1,[B]:0},msgs:[{by:G,text:'Tiệm trà của mẹ mình khai trương tháng sau, anh làm kịp không?',at:ago(0,8,10)}]}],
  notes:[
   {id:1,to:A,new:1,text:'Lê Văn B vừa tải bản thiết kế Đợt 3 cho đơn #BL-008',at:o8.drafts[2].at,go:'orders-BL-008'},
   {id:2,to:A,new:1,text:'Đơn #BL-007 đã hoàn thành, mời bạn đánh giá',at:ago(5),go:'reviews-BL-007'},
   {id:3,to:B,new:1,text:'Đơn mới #BL-009 từ Đặng Ngọc G, hãy phản hồi trong 24 giờ',at:ago(0),go:'orders-BL-009'},
   {id:4,to:C,new:1,text:'Hoàng Lan E gửi hồ sơ nhà thiết kế, chờ duyệt',at:ago(2),go:'designers'}],
  logs:[{at:ago(8,14),by:'Quản trị viên',text:'Duyệt mẫu "Logo tiệm trà chiều cổ điển"'},{at:ago(30),by:'Quản trị viên',text:'Khóa tài khoản Lý Minh K: Nhiều lần đặt đơn rồi bỏ'}],
  claims:[{id:1,order:'BL-006',by:K,text:'File AI bàn giao bị thiếu lớp chữ, nhờ hệ thống hỗ trợ.',at:ago(33),status:'Đang xử lý',reply:''}],
  outs:[{id:1,ntk:B,amount:3000000,at:ago(20),status:'Đã chi trả',reason:''},{id:2,ntk:B,amount:2000000,at:ago(1),status:'Chờ duyệt',reason:''}],
  cfg:{coc:30,phi:10,luot:3,phisua:150000,vip:8000000,giam:10,mb:10,bank:'Ngân hàng Mẫu',stk:'0000 000 000',chu:'CONG TY BRANDLAB (MAU)',qr:'',banner:'',off:false,
   rules:'1. Khách đặt cọc 30% giá trị đơn khi đặt dịch vụ, 70% còn lại trả sau khi duyệt thiết kế.\n2. Nhà thiết kế phản hồi đơn trong 24 giờ. Nếu từ chối hoặc quá hạn, khách được đổi nhà thiết kế hoặc hoàn cọc.\n3. Mỗi đơn có 3 lượt chỉnh sửa miễn phí. Từ lượt thứ 4, khách trả phí trước khi sửa.\n4. File gốc được bàn giao sau khi khách thanh toán đủ.'}};
}
