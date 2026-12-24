# Cấu trúc cơ sở dữ liệu BrandLab

Website dùng **Cloud Firestore** (Firebase). Firestore lưu dữ liệu theo *nhóm tài liệu* (collection), không dùng bảng SQL, nên không có file `schema.sql`.
Có 14 nhóm. Ai được đọc và ghi từng nhóm được quy định trong [ma-nguon/kho/rules.txt](ma-nguon/kho/rules.txt).
Mật khẩu do Firebase Authentication quản lý, không lưu trong cơ sở dữ liệu.

## 1. Tài khoản

| Nhóm | Nội dung | Trường chính |
|---|---|---|
| `users` | Hồ sơ người dùng | `id`, `no` (mã hiển thị), `role` (`kh`: khách hàng, `ntk`: nhà thiết kế), `name`, `email`, `phone`, `status`, `created`, `addr`, `photo`, `bio`, `spec` (chuyên môn), `favs` (mẫu đã lưu), `cv`, `folio` (portfolio) |
| `designers` | Phần hồ sơ nhà thiết kế ai cũng xem được | `id`, `no`, `role`, `name`, `spec`, `bio`, `photo`, `status`, `created` |

## 2. Mẫu thiết kế và gói dịch vụ

| Nhóm | Nội dung | Trường chính |
|---|---|---|
| `designs` | Mẫu thiết kế | `id`, `designer`, `title`, `desc`, `tags`, `style`, `topic`, `pack`, `mocks` (chất liệu ghép thử), `g` (hình mẫu), `date`, `status`, `rev` (số lần sửa), `note`, `reason` (lý do từ chối) |
| `packs` | Gói riêng của nhà thiết kế | `id`, `designer`, `name`, `type`, `price`, `days`, `items`, `status`, `reason`, `next` (bản sửa đang chờ duyệt) |
| `combos` | Gói ưu đãi của BrandLab | `id`, `name`, `type`, `price` (giá gốc), `off` (% giảm), `days`, `items`, `need` (điều kiện áp dụng), `status` |

## 3. Đơn hàng

| Nhóm | Nội dung | Trường chính |
|---|---|---|
| `orders` | Đơn đặt dịch vụ | `id`, `customer`, `designer`, `pack` (gói lúc đặt), `project`, `desc`, `atts` (tệp đính kèm), `disc` (ưu đãi), `total`, `coc` (tiền cọc), `created`, `status`, `used` (lượt sửa đã dùng), `drafts` (các đợt thiết kế), `fbs` (góp ý), `pays` (giao dịch), `paid` (số đã trả), `files` (file gốc), `review` (đánh giá) |
| `reviews` | Bản công khai của đánh giá | `id` (mã đơn), `designer`, `customer`, `kn` (tên khách), `project`, `done`, `review` |
| `claims` | Khiếu nại | `id`, `order`, `by`, `text`, `at`, `status`, `reply` |
| `outs` | Yêu cầu rút tiền | `id`, `ntk`, `amount`, `at`, `status`, `reason` |

Trạng thái đơn: Chờ đặt cọc → Chờ xác nhận → Đang phác thảo → Chờ duyệt → Chờ thanh toán → Hoàn thành. Ngoài ra có Chờ khách chọn và Đã hủy.

## 4. Liên lạc và vận hành

| Nhóm | Nội dung | Trường chính |
|---|---|---|
| `chats` | Tin nhắn khách hàng và nhà thiết kế | `id`, `kh`, `kn`, `ntk`, `msgs` (các tin: `by`, `text`, `at`), `read` |
| `notes` | Thông báo | `id`, `to`, `text`, `at`, `go` (trang cần mở), `new`, `un` |
| `logs` | Nhật ký hệ thống | `id`, `at`, `by`, `text` |
| `meta` | Cấu hình | `cfg` (tỷ lệ cọc, phí nền tảng, số lượt sửa, tài khoản nhận tiền, quy định), `cats` (danh mục phong cách, chủ đề) |
| `blobs` | Ảnh và tệp, chia thành nhiều phần nhỏ | `o` (người gửi), `n` (số phần), `d` (nội dung) |

## 5. Quan hệ chính

- Một khách hàng có nhiều đơn: `orders.customer` → `users.id`
- Một nhà thiết kế có nhiều đơn, gói và mẫu: `orders.designer`, `packs.designer`, `designs.designer` → `users.id`
- Một đơn có tối đa một đánh giá: `reviews.id` = `orders.id`
- Khiếu nại thuộc về một đơn: `claims.order` → `orders.id`
- Yêu cầu rút tiền thuộc về nhà thiết kế: `outs.ntk` → `users.id`

## 6. Dữ liệu mẫu

Nằm trong [ma-nguon/src/data.js](ma-nguon/src/data.js) và [ma-nguon/src/lib.js](ma-nguon/src/lib.js): người dùng, mẫu thiết kế, gói dịch vụ, đơn hàng, đánh giá. Tên người, email và số tiền đều là ví dụ.
