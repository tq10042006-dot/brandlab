const bare=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d'); // bỏ dấu tiếng Việt
/* ===== 2b. KHO MẪU MỞ RỘNG VÀ TỪ KHÓA ===== */
const EDU='Giáo dục, trường học';
const TOP2=['Quán cà phê','Nhà hàng, đồ ăn','Tiệm hoa','Studio chụp ảnh','Thời trang','Công nghệ',EDU,'Y tế','Làm đẹp','Nông sản','Thú cưng','Xây dựng','Media, giải trí','Thể thao','Du lịch, khách sạn','Vận tải, giao hàng','Tài chính, luật','Mẹ và bé'];
/* hashtag của 14 mẫu đầu tiên */
const TAG1={
 m1:'quán cà phê, coffee, hạt cà phê, cà phê rang xay, cafe, retro, quý phái, sang trọng',
 m2:'nhà hàng, nhà hàng sang chảnh, fine dining, món Âu, đầu bếp, tiệc cưới, restaurant, cao cấp',
 m3:'gà rán, đồ ăn nhanh, fast food, đùi gà, gà chiên giòn, quán ăn vặt, con gà',
 m4:'tiệm hoa, shop hoa tươi, flower, bông hoa, nhẹ nhàng, chữ viết tay, quà tặng',
 m5:'studio chụp ảnh, máy ảnh, camera, photo, nhiếp ảnh, ống kính, chụp hình',
 m6:'thời trang, may đo, tiệm may, quần áo, kim chỉ, áo dài, fashion, thêu tay',
 m7:'công nghệ, app, ứng dụng, startup, phần mềm, mạng lưới, chữ N, software',
 m8:'trường học, đọc sách, trẻ em, thư viện, mầm non, nhà sách, mầm cây, giáo dục',
 m9:'spa, hoa sen, massage, trị liệu, thư giãn, yoga, chăm sóc da, làm đẹp',
 m10:'nông sản, rau sạch, nông trại, ruộng bậc thang, organic, trang trại, đồi núi, mặt trời',
 m11:'tiệm bánh mì, bánh mì, bakery, lò bánh, bánh ngọt, ăn sáng, đồ nướng',
 m12:'quán trà, trà chiều, tách trà, trà sữa, tea, quán nước, lá trà',
 m13:'xây dựng, khối lập phương, kiến trúc, nội thất, công ty xây dựng, hình khối',
 m14:'thú cưng, con mèo, mèo đen, pet shop, cat, phụ kiện mèo'};
/* mã tranh, tên mẫu, phong cách, chủ đề, nhà thiết kế, hashtag, mô tả */
const _B='22345678',_P='22345679',_N='22345684';
const LIB=[
 ['phin','Logo cà phê phin truyền thống','Cổ điển','Quán cà phê',_N,'cà phê phin, cà phê sữa đá, quán cà phê, coffee, cafe vỉa hè, cà phê truyền thống, giọt cà phê','Chiếc phin nhỏ từng giọt xuống tách, tông nâu đậm và vàng kem.'],
 ['pho','Logo quán phở gia truyền','Cổ điển','Nhà hàng, đồ ăn',_N,'quán phở, bát phở, món Việt, bún phở, đũa, noodle, quán ăn sáng, ẩm thực Việt','Bát phở bốc khói với đôi đũa, hợp với biển hiệu và tô in logo.'],
 ['ot','Logo quán lẩu nướng vị cay','Vui nhộn','Nhà hàng, đồ ăn',_B,'quán lẩu, đồ nướng, quả ớt, món cay, quán nhậu, bbq, lẩu nướng, gia vị','Quả ớt đỏ căng trên nền xanh lá, nhìn là thấy cay.'],
 ['tulip','Logo tiệm hoa tulip','Mềm mại','Tiệm hoa',_P,'tiệm hoa, hoa tulip, bó hoa, shop hoa tươi, flower, quà sinh nhật, hoa tươi','Ba bông tulip buộc thành bó, nét mềm và thoáng.'],
 ['huongduong','Logo hoa hướng dương cho dịch vụ sự kiện','Vui nhộn','Tiệm hoa',_B,'hoa hướng dương, sunflower, hoa sự kiện, trang trí tiệc, hoa khai trương, điện hoa','Bông hướng dương rực rỡ trên nền tím, dễ nhận ra từ xa.'],
 ['mayanh','Logo studio chụp ảnh trẻ trung','Hiện đại','Studio chụp ảnh',_B,'máy ảnh, camera, chụp ảnh, studio ảnh, photo, nhiếp ảnh, chụp kỷ yếu, chụp sản phẩm','Máy ảnh tối giản với ống kính cam san hô.'],
 ['anhcuoi','Logo dịch vụ chụp ảnh cưới','Mềm mại','Studio chụp ảnh',_P,'ảnh cưới, đám cưới, wedding, nhẫn cưới, áo cưới, cô dâu chú rể, chụp ảnh cưới, album','Đôi nhẫn lồng nhau trong khung ảnh lấy liền.'],
 ['mu','Logo cửa hàng mũ nón','Cổ điển','Thời trang',_N,'mũ nón, cái mũ, phụ kiện, thời trang nam, hat, cửa hàng quần áo, vintage','Chiếc mũ vành rộng với dải ruy băng đỏ.'],
 ['giay','Logo shop giày thể thao','Hiện đại','Thời trang',_B,'giày dép, giày thể thao, sneaker, shop giày, đôi giày, chạy bộ, shoes, thời trang trẻ','Đôi sneaker trắng đế vàng, khỏe và năng động.'],
 ['maydt','Logo dịch vụ điện toán đám mây','Hiện đại','Công nghệ',_B,'đám mây, cloud, điện toán đám mây, lưu trữ dữ liệu, phần mềm, máy chủ, công nghệ thông tin, hosting','Đám mây nối xuống ba nút mạch, màu xanh neon trên nền đêm.'],
 ['robot','Logo ứng dụng trí tuệ nhân tạo','Vui nhộn','Công nghệ',_B,'robot, trí tuệ nhân tạo, AI, chatbot, ứng dụng, app, tự động hóa, đồ chơi công nghệ','Chú robot màu cam thân thiện, dùng được làm biểu tượng ứng dụng.'],
 ['cu','Logo trung tâm gia sư chim cú','Vui nhộn',EDU,_P,'con cú, chim cú, gia sư, trung tâm luyện thi, mũ cử nhân, học tập, tốt nghiệp, trường học','Cú mèo đội mũ cử nhân, vừa học thức vừa gần gũi.'],
 ['truong','Logo trường tiểu học','Cổ điển',EDU,_N,'trường học, trường tiểu học, học sinh, mái trường, lớp học, school, hoa phượng, trường cấp hai','Ngôi trường mái nhọn với lá cờ trên đỉnh, màu đỏ hoa phượng.'],
 ['abc','Logo trung tâm tiếng Anh thiếu nhi','Vui nhộn',EDU,_P,'tiếng Anh, trung tâm ngoại ngữ, english, trẻ em, học tiếng Anh, bảng chữ cái, mầm non, du học','Bong bóng thoại chứa ba chữ cái đầu tiên bé học.'],
 ['son','Logo thương hiệu son môi','Sang trọng','Làm đẹp',_P,'son môi, mỹ phẩm, trang điểm, makeup, cosmetic, shop mỹ phẩm, thỏi son, làm đẹp','Thỏi son đỏ mận với vòng vàng, nữ tính và gọn.'],
 ['toc','Logo salon tóc','Sang trọng','Làm đẹp',_N,'salon tóc, cắt tóc, tiệm tóc, barber, cây kéo, làm tóc, hair salon, uốn nhuộm, tiệm hớt tóc','Kéo và lược màu đồng trên nền đen.'],
 ['carot','Logo rau củ hữu cơ','Vui nhộn','Nông sản',_P,'cà rốt, củ cà rốt, rau củ, rau sạch, organic, cửa hàng thực phẩm sạch, hữu cơ, vegetable','Củ cà rốt mập lá xanh, hợp với túi giấy và tem dán.'],
 ['lua','Logo gạo sạch bông lúa','Thiên nhiên','Nông sản',_N,'bông lúa, gạo sạch, lúa gạo, nông dân, đồng ruộng, hợp tác xã, rice, ngũ cốc','Bông lúa trĩu hạt nghiêng cùng chiếc lá, tông vàng đất.'],
 ['bo','Logo vườn trái cây quả bơ','Tối giản','Nông sản',_P,'quả bơ, trái cây, avocado, trái cây tươi, sinh tố, vườn cây, hoa quả sạch, fruit','Nửa quả bơ cắt đôi, chỉ bốn mảng màu.'],
 ['chuot','Logo cửa hàng hamster và chuột cảnh','Vui nhộn','Thú cưng',_B,'con chuột, chuột hamster, hamster, chuột cảnh, mouse, thú cưng, pet shop, vật nuôi nhỏ','Chú chuột tai to má tròn trên nền xanh nhạt.'],
 ['cho','Logo spa và khách sạn cho chó','Vui nhộn','Thú cưng',_P,'con chó, cún con, chó mèo, spa thú cưng, khách sạn chó, dog, puppy, cắt tỉa lông, thú cưng','Cún con tai cụp, ánh mắt hiền.'],
 ['thuy','Logo phòng khám thú y','Hiện đại','Thú cưng',_B,'thú y, bác sĩ thú y, dấu chân, phòng khám thú y, bệnh viện thú cưng, chó mèo, vet, paw','Dấu chân mang chữ thập, nói rõ nghề ngay từ cái nhìn đầu tiên.'],
 ['ca','Logo cửa hàng cá cảnh','Vui nhộn','Thú cưng',_N,'con cá, cá cảnh, cá vàng, hồ cá, thủy sinh, bể cá, fish, aquarium, hải sản','Cá vàng thổi bong bóng trong làn nước xanh.'],
 ['nha','Logo công ty xây nhà trọn gói','Tối giản','Xây dựng',_B,'ngôi nhà, xây nhà, nhà ở, bất động sản, sửa nhà, mái nhà, house, nội thất','Ngôi nhà mái đỏ dựng bằng vài mảng hình đơn giản.'],
 ['cau','Logo nhà thầu công trình','Hình học','Xây dựng',_B,'cần cẩu, nhà thầu, công trình, xây dựng, thi công, cẩu tháp, crane, kỹ sư','Cẩu tháp đen trên nền vàng công trường.'],
 ['gach','Logo cửa hàng vật liệu xây dựng','Hình học','Xây dựng',_N,'gạch đá, viên gạch, vật liệu xây dựng, xi măng, thợ xây, ốp lát, brick, cát đá','Bức tường gạch đang xây cùng chiếc bay thợ hồ.'],
 ['tamay','Logo phòng khám đa khoa','Hiện đại','Y tế',_P,'phòng khám, bệnh viện, bác sĩ, y tế, trái tim, chữ thập, sức khỏe, clinic, tim mạch','Chữ thập ôm trái tim có nhịp đập, màu xanh ngọc tin cậy.'],
 ['rang','Logo nha khoa','Tối giản','Y tế',_B,'nha khoa, răng, cái răng, niềng răng, nụ cười, dental, phòng khám răng, nha sĩ, trồng răng','Chiếc răng trắng đang cười, có ánh lấp lánh.'],
 ['thuoc','Logo nhà thuốc','Thiên nhiên','Y tế',_N,'nhà thuốc, hiệu thuốc, viên thuốc, dược sĩ, thảo dược, thuốc nam, pharmacy, đông y, dược phẩm','Viên con nhộng mọc lá, gợi thuốc lành từ thiên nhiên.'],
 ['mat','Logo bệnh viện mắt','Hình học','Y tế',_P,'con mắt, bệnh viện mắt, mắt kính, nhãn khoa, kính thuốc, eye, khám mắt, cửa hàng kính','Con mắt mở to với ba tia sáng.'],
 ['mic','Logo kênh podcast và radio','Hiện đại','Media, giải trí',_B,'podcast, micro, radio, phát thanh, âm thanh, thu âm, media, talkshow, mc','Micro phòng thu và sóng âm hai bên.'],
 ['phim','Logo nhà sản xuất video','Hiện đại','Media, giải trí',_B,'làm phim, quay phim, video, sản xuất video, điện ảnh, phim ảnh, media, clapper, dựng phim','Bảng clapper với nút phát màu đỏ.'],
 ['nhac','Logo phòng thu âm nhạc','Tối giản','Media, giải trí',_N,'âm nhạc, nốt nhạc, phòng thu, ca sĩ, music, ban nhạc, lớp học nhạc, karaoke, nhạc cụ','Nốt nhạc đôi với hai đầu màu cam.'],
 ['tivi','Logo công ty truyền thông','Cổ điển','Media, giải trí',_P,'truyền thông, truyền hình, tivi, media, quảng cáo, marketing, youtube, kênh video, tin tức','Tivi ăng ten kiểu cũ chiếu nút phát.'],
 ['ta','Logo phòng gym','Hiện đại','Thể thao',_B,'phòng gym, tập gym, thể hình, tạ tay, fitness, thể thao, huấn luyện viên, sức khỏe','Tạ tay đỏ trắng đặt nghiêng, chữ dày.'],
 ['bong','Logo câu lạc bộ bóng đá','Hình học','Thể thao',_N,'bóng đá, quả bóng, đội bóng, sân cỏ, football, soccer, thể thao, câu lạc bộ, giải đấu','Quả bóng năm cánh đen trắng trên nền cỏ non.'],
 ['dao','Logo resort biển','Thiên nhiên','Du lịch, khách sạn',_P,'resort, khách sạn, bãi biển, cây dừa, du lịch biển, nghỉ dưỡng, beach, homestay, hòn đảo','Cây dừa nghiêng trước mặt trời lặn.'],
 ['maybay','Logo công ty tour du lịch','Tối giản','Du lịch, khách sạn',_B,'du lịch, máy bay, tour du lịch, vé máy bay, travel, máy bay giấy, phượt, lữ hành','Máy bay giấy lao lên, để lại vệt gió vàng.'],
 ['xetai','Logo dịch vụ giao hàng','Hiện đại','Vận tải, giao hàng',_B,'giao hàng, xe tải, ship hàng, vận chuyển, shipper, delivery, logistics, xe cộ, chuyển phát nhanh','Xe tải lao nhanh với ba vạch gió.'],
 ['thung','Logo dịch vụ chuyển nhà','Vui nhộn','Vận tải, giao hàng',_P,'chuyển nhà, thùng hàng, đóng gói, kho bãi, vận chuyển, hộp quà, box, gửi hàng, bưu kiện','Thùng hàng mọc đôi cánh trắng.'],
 ['heo','Logo ứng dụng tiết kiệm','Vui nhộn','Tài chính, luật',_P,'con heo, heo đất, tiết kiệm, tài chính, ngân hàng, đầu tư, tiền bạc, con lợn, kế toán','Heo đất hồng đón đồng xu vàng.'],
 ['luat','Logo văn phòng luật','Sang trọng','Tài chính, luật',_N,'văn phòng luật, luật sư, cán cân, công lý, pháp lý, law, tư vấn luật, công chứng','Cán cân vàng đồng trên nền xanh đen, trang nghiêm.'],
 ['gau','Logo cửa hàng đồ chơi trẻ em','Mềm mại','Mẹ và bé',_P,'con gấu, gấu bông, đồ chơi, trẻ em, teddy, shop mẹ và bé, thú nhồi bông, quà cho bé','Gấu bông nâu tai tròn, nhìn là muốn ôm.'],
 ['xenoi','Logo cửa hàng đồ sơ sinh','Mềm mại','Mẹ và bé',_P,'xe nôi, em bé, đồ sơ sinh, mẹ bầu, baby, quần áo trẻ em, sữa bột, mẹ và bé','Xe nôi mái hồng có trái tim nhỏ.'],
 ['meo','Logo quán cà phê mèo','Vui nhộn','Thú cưng',_P,'con mèo, mèo mướp, cà phê mèo, chó mèo, pet shop, cat, thú cưng, phụ kiện cho mèo, dễ thương','Mèo mướp cam má phúng phính trên nền tím nhạt.'],
];
/* từ khóa chung: mọi mẫu thuộc chủ đề hoặc phong cách này đều có thêm các từ sau */
const TOPKEY={'Quán cà phê':'quán cà phê, cafe, coffee, đồ uống, quán nước, giải khát','Nhà hàng, đồ ăn':'nhà hàng, đồ ăn, quán ăn, ẩm thực, food, món ăn','Tiệm hoa':'tiệm hoa, cửa hàng hoa, hoa tươi, flower shop','Studio chụp ảnh':'studio, chụp ảnh, chụp hình, nhiếp ảnh, photography','Thời trang':'thời trang, quần áo, fashion, cửa hàng quần áo','Công nghệ':'công nghệ, phần mềm, technology, tech, máy tính, kỹ thuật số',[EDU]:'giáo dục, trường học, lớp học, education, school, trung tâm dạy học, học sinh, sinh viên','Y tế':'y tế, sức khỏe, bệnh viện, phòng khám, medical, health, bác sĩ, chăm sóc sức khỏe','Làm đẹp':'làm đẹp, thẩm mỹ, beauty, thẩm mỹ viện','Nông sản':'nông sản, nông nghiệp, thực phẩm sạch, farm, trồng trọt','Thú cưng':'thú cưng, động vật, vật nuôi, pet shop, con vật, thú nuôi','Xây dựng':'xây dựng, công trình, kiến trúc, construction, nhà cửa','Media, giải trí':'media, truyền thông, giải trí, entertainment, nghe nhìn, sự kiện','Thể thao':'thể thao, sport, vận động, rèn luyện sức khỏe','Du lịch, khách sạn':'du lịch, khách sạn, travel, hotel, kỳ nghỉ','Vận tải, giao hàng':'vận tải, giao hàng, vận chuyển, delivery','Tài chính, luật':'tài chính, luật, kinh doanh, business, công ty tư vấn, văn phòng','Mẹ và bé':'mẹ và bé, trẻ em, em bé, trẻ con, kids'};
const STYKEY={'Tối giản':'tối giản, đơn giản, minimal','Cổ điển':'cổ điển, retro, vintage, truyền thống, hoài cổ','Hiện đại':'hiện đại, modern, trẻ trung, năng động','Sang trọng':'sang trọng, cao cấp, luxury, quý phái, sang chảnh','Vui nhộn':'vui nhộn, dễ thương, cute, hoạt hình, ngộ nghĩnh','Mềm mại':'mềm mại, nhẹ nhàng, nữ tính, dịu dàng','Hình học':'hình học, geometric, hình khối, mạnh mẽ','Thiên nhiên':'thiên nhiên, tự nhiên, nature, cây lá, xanh sạch'};
/* đoán tên màu của logo để tìm được "màu đỏ", "màu xanh lá"... */
function hue(x){const [r,g,b]=[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)/255),M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2;if(l<.16)return 'màu đen';if(d<.1)return l>.85?'màu trắng':'màu xám';let h=M===r?((g-b)/d)%6:M===g?(b-r)/d+2:(r-g)/d+4;h=(h*60+360)%360;if(l>.88)return '';if(h<14||h>345)return l<.3?'màu nâu':l>.72?'màu hồng':'màu đỏ';if(h<42)return l<.45?'màu nâu':'màu cam';if(h<65)return 'màu vàng';if(h<165)return 'màu xanh lá';if(h<250)return 'màu xanh dương';if(h<295)return 'màu tím';return l<.3?'màu tím':'màu hồng'}
const colors=g=>ART[g?.k]?[...new Set([ART[g.k].b,ART[g.k].c,ART[g.k].a].map(hue).filter(Boolean))]:[];
const tagsOf=d=>{const t=String(d.tags||'');return [...new Set((/[,#]/.test(t)?t.split(/[,#]+/):[t]).map(x=>x.trim()).filter(Boolean))]};

/* --- tìm kiếm ---
   Mỗi từ khách gõ được so với hashtag, tên, chủ đề, phong cách, màu, mô tả của mẫu.
   Gõ từ 2 từ trở lên: mẫu hiện ra khi khớp ít nhất 2 từ. Gõ 1 từ: khớp 1 từ là hiện. */
const wkey=w=>{const n=w.toLowerCase().normalize('NFD');return n.replace(/[\u0300-\u036f]/g,'')+'|'+(n.match(/[\u0300-\u036f]/g)||[]).sort().join('')};
const words=s=>String(s).normalize('NFC').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean).map(w=>({w,k:wkey(w),b:bare(w),acc:w!==bare(w)}));
const STOP=new Set(['logo','mẫu','mau','thiết','thiet','kế','ke','cho','của','và','va','các','những','một','tôi','muốn','tìm','kiếm','dạng','loại','kiểu','có','với','về'].map(wkey));
/* từ đệm: tự nó không nói lên điều gì, chỉ tính khi đứng cùng cụm với một từ khác cũng khớp */
const WEAK=new Set('con cái quán tiệm shop cửa hàng nhà đồ màu công ty trung tâm dịch vụ thương hiệu bộ đôi quả trái cây chiếc hoa học sinh ăn bé em sĩ viện phòng sản phẩm cảnh sạch tươi đẹp nhỏ lớn mới xanh ngành việt nam'.split(' ').map(bare));
const phrases=d=>{const u=U(d.designer);return [...tagsOf(d).map(t=>[t,4]),[d.title,3],...(TOPKEY[d.topic]||d.topic).split(', ').map(t=>[t,2]),[d.topic,2],...(STYKEY[d.style]||d.style).split(', ').map(t=>[t,2]),...colors(d.g).map(t=>[t,2]),[ART[d.g?.k]?.name||'',2],[u?.name||'',2],[d.desc,1]].map(([t,w])=>[words(t),w])};
function rank(q,list){
 let w=words(q);const s=w.filter(x=>!STOP.has(x.k));if(s.length)w=s;w=w.filter((x,i)=>w.findIndex(y=>y.k===x.k)===i);
 if(!w.length)return list.map(d=>[d,0,1]);
 const run=loose=>list.map(d=>{
  const best=w.map(()=>0);let score=0;
  for(const [p,wt] of phrases(d)){
   if(loose&&wt<2)continue; // khi đoán từ gõ thiếu dấu thì bỏ qua phần mô tả
   const hit=w.map((x,i)=>p.some(t=>STOP.has(t.k)&&t.k!==x.k?false:x.acc&&!loose?t.k===x.k:t.b===x.b||i===w.length-1&&x.b.length>1&&(x.acc&&!loose?t.w.startsWith(x.w):t.b.startsWith(x.b))));
   const n=hit.filter(Boolean).length;if(!n)continue;
   const strong=w.some((x,i)=>hit[i]&&!WEAK.has(x.b));
   hit.forEach((h,i)=>{if(h&&(w.length===1||n>1||strong))best[i]=Math.max(best[i],wt)});
   if(n===w.length)score+=wt*4;
  }
  return [d,score+best.reduce((a,b)=>a+b,0)*3,best.filter(Boolean).length];
 });
 let r=run(false);const need=Math.min(2,w.length);
 if(!r.some(x=>x[2]>=need))r=run(true);
 return r.map(([d,s,n])=>[d,s,n>=need?1:n?.5:0]);
}
/* đưa kho mẫu mới vào dữ liệu đang có của người dùng, không động vào đơn hàng hay tài khoản */
/* gói ưu đãi của website: price = giá gốc, off = % giảm, need = điều kiện (done: số đơn đã hoàn thành, vip: hạng V.I.P) */
const COMBO=()=>{const LG='Thiết kế logo',BR='Bộ nhận diện thương hiệu';return [
 ['w1',LG,'Gói Basic',700000,0,4,['1 phương án logo','File PNG, JPG']],
 ['w2',LG,'Gói Tiết Kiệm',1200000,15,6,['2 phương án logo','File PNG, JPG','1 mẫu danh thiếp']],
 ['w3',LG,'Gói Hội Viên',2000000,20,8,['3 phương án logo','File AI, PNG, JPG','Ảnh đại diện và ảnh bìa mạng xã hội'],{done:1}],
 ['w4',LG,'Gói Thành Viên Thân Thiết',2600000,25,10,['4 phương án logo','File AI, PSD, PNG, JPG','Danh thiếp và tem dán'],{done:3}],
 ['w5',LG,'Gói Cao Cấp',3800000,10,12,['5 phương án logo','File AI, PSD, PNG, JPG','Bản một màu, bản ngang và dọc','Ghép thử trên 6 chất liệu']],
 ['w6',LG,'Gói Đãi Ngộ',3200000,30,10,['5 phương án logo','File AI, PSD, PNG, JPG','Danh thiếp, tem dán, ảnh mạng xã hội'],{vip:1}],
 ['w7',BR,'Gói Basic',2400000,0,10,['Logo và bảng màu','Danh thiếp','File PNG, JPG']],
 ['w8',BR,'Gói Tiết Kiệm',3600000,15,14,['Logo, bảng màu, kiểu chữ','Danh thiếp, phong bì','File AI, PNG, JPG']],
 ['w9',BR,'Gói Hội Viên',4500000,20,16,['Logo, bảng màu, kiểu chữ','Danh thiếp, túi giấy, tem nhãn','Bộ ảnh mạng xã hội'],{done:1}],
 ['w10',BR,'Gói Thành Viên Thân Thiết',5600000,25,18,['Bộ nhận diện 8 hạng mục','Biển hiệu và bao bì','Bộ ảnh mạng xã hội'],{done:3}],
 ['w11',BR,'Gói Cao Cấp',8500000,10,24,['Bộ nhận diện 12 hạng mục','Sách hướng dẫn thương hiệu','Biển hiệu, bao bì, đồng phục']],
 ['w12',BR,'Gói Đãi Ngộ',7000000,30,21,['Bộ nhận diện 12 hạng mục','Sách hướng dẫn thương hiệu','Bao bì và bộ ảnh mạng xã hội'],{vip:1}],
].map(([id,type,name,price,off,days,items,need])=>({id,type,name,price,off,days,items,need:need||null,status:'Đang bán'}))};
/* mỗi mẫu gắn với một gói của nhà thiết kế, giá hiện trên mẫu là giá gói đó */
const PKOF={[_B]:['g1','g2','g3'],[_N]:['g4','g5'],[_P]:['g6','g7','g8']};
function linkPack(s){const n={};s.designs.forEach(d=>{if(d.pack!==undefined)return;const L=PKOF[d.designer];if(L&&/^[mn]\d{1,2}$/.test(d.id)){n[d.designer]=(n[d.designer]??-1)+1;d.pack=L[n[d.designer]%L.length]}else d.pack=''})}
function upgrade(s){
 /* tài khoản quản trị là cố định: không dùng tài khoản mẫu cũ, email chỉ điền sau khi đăng nhập đúng */
 s.users.forEach(u=>{if(u.role!=='qtv')return;u.pw='qtv';if(u.name==='Trần Bình C')u.name='Quản trị viên';if(u.email.endsWith('@example.com'))u.email=S?.users.find(x=>x.id===u.id)?.email||''});
 s.combos??=COMBO();addDossier(s);if(s.lib===3)linkPack(s);
 if(s.lib===3)return s;
 s.designs.forEach(d=>{if(TAG1[d.id])d.tags=TAG1[d.id];if(d.topic==='Giáo dục')d.topic=EDU});
 LIB.forEach(([k,title,style,topic,designer,tags,desc],i)=>{const id='n'+(i+1);if(!s.designs.some(d=>d.id===id)&&s.users.some(u=>u.id===designer))s.designs.push({id,g:{k},title,style,topic,designer,date:ago(5+(i*37)%88),tags,desc,status:'Công khai',mocks:[...MOCKS],rev:0,note:'',reason:''})});
 s.top=[...TOP2,...s.top.filter(t=>t!=='Giáo dục'&&!TOP2.includes(t))];
 s.lib=3;linkPack(s);return s;
}
Object.entries(MORE_ART).forEach(([k,v])=>ANAME[k]=v[4]);
