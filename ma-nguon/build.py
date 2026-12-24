b = open('logo.b64').read().strip()
n, d = open('qr.txt').read().split('|')
icon = open('icon.b64').read().strip()
css = open('src/style.css').read()
js = '\n'.join(open(f'src/{x}.js').read() for x in ('art', 'art2', 'data', 'lib', 'dossier', 'core', 'pages', 'cloud', 'actions'))
html = f'''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>BrandLab</title>
<meta name="claude:search" content="Website BrandLab đặt dịch vụ thiết kế logo và bộ nhận diện thương hiệu, đồ án với dữ liệu mẫu. Khách hàng tìm mẫu, đặt đơn, đặt cọc, duyệt bản thiết kế và đánh giá; nhà thiết kế nhận đơn, đăng mẫu, xem doanh thu; quản trị viên duyệt mẫu, quản lý tài khoản, thống kê. Giao diện xanh tím, giống một sàn dịch vụ freelance.">
<meta name="description" content="BrandLab: website đặt dịch vụ thiết kế logo và bộ nhận diện thương hiệu. Đồ án môn Công nghệ phần mềm, Nhóm 5.">
<meta property="og:title" content="BrandLab">
<meta property="og:description" content="Website đặt dịch vụ thiết kế logo và bộ nhận diện thương hiệu, đồ án Nhóm 5.">
<meta name="theme-color" content="#272749">
<link rel="icon" type="image/png" href="data:image/png;base64,{icon}">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400..800&family=Montserrat+Alternates:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,500;0,700;1,400;1,500&family=Dancing+Script:wght@700&family=Baloo+2:wght@700;800&family=Oswald:wght@600;700&family=Lobster&display=swap">
<style>
:root{{--logo:url(data:image/png;base64,{b})}}
{css}
.ol.long{{max-height:720px;overflow:auto}}@media(max-width:860px){{.ol.long{{max-height:300px}}}}
@media print{{header,footer,.btn,form{{display:none!important}}body{{background:#fff}}}}
</style>
</head>
<body>
<div id="app" style="display:contents"><p style="padding:40px;text-align:center">Đang mở BrandLab...</p></div>
<noscript><p style="padding:20px;text-align:center">Website cần bật JavaScript để chạy. Bạn bật JavaScript trong cài đặt trình duyệt rồi tải lại trang.</p></noscript>
<div id="toast" role="status" aria-live="polite"></div>
<script>
{{
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}}[c]));
const QR=[{n},'{d.strip()}']; // mã QR mẫu, chỉ chứa dòng chữ "BrandLab - ban chay thu"
{js}
}}
</script>
</body>
</html>
'''
open('site/index.html', 'w').write(html)
s = html[html.rindex('<script>') + 8:html.rindex('</script>')]
open('chk.js', 'w').write(s)
print(len(html) // 1024, 'KB')
