# k20-day48-nextjs-invoice-auth

Ứng dụng quản lý hóa đơn xây dựng tiếp từ bài buổi 47 trên nền tảng **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Neon PostgreSQL**, **Zod**, **jose** và **bcryptjs**, hoàn thiện xử lý lỗi, biểu mẫu dễ tiếp cận (accessibility) và xác thực đăng nhập/đăng xuất bảo vệ `/dashboard`.

- **Bản deploy Vercel:** `https://k20-day48-nextjs-invoice-auth-three.vercel.app/`

## Công nghệ sử dụng

- **Framework & Ngôn ngữ:** Next.js (App Router), TypeScript, React
- **Giao diện:** Tailwind CSS
- **Cơ sở dữ liệu:** Neon PostgreSQL (`@neondatabase/serverless`, `uuid`, `pgcrypto`)
- **Xác thực & Session:** `bcryptjs`, `jose`, cookie `httpOnly`, `proxy.ts`
- **Kiểm tra dữ liệu:** Zod & Server Actions (`useActionState`)

## Biến môi trường

Tạo file `.env.local` ở thư mục gốc dự án (không đẩy file này lên GitHub và không ghi giá trị bí mật vào tài liệu) với các biến sau:

- `DATABASE_URL`
- `SESSION_SECRET`

Trên Vercel, khai báo đầy đủ hai biến `DATABASE_URL` và `SESSION_SECRET` trong phần cấu hình Environment Variables của project rồi redeploy.

## Khởi tạo cơ sở dữ liệu

1. Giữ nguyên schema và dữ liệu mẫu hiện có từ bài buổi 47.
2. Mở **Neon SQL Editor** và chạy toàn bộ nội dung trong file `db.sql` ở thư mục gốc để tạo bảng `users` và tài khoản đăng nhập mẫu.

### Tài khoản mẫu để đăng nhập

- **Email:** `user@nextmail.com`
- **Mật khẩu:** `123456`

## Cách cài đặt và chạy

Cài đặt phụ thuộc:

```bash
pnpm install
```

Chạy môi trường phát triển tại local:

```bash
pnpm dev
```

Kiểm tra bản build production trước khi đẩy code hoặc deploy:

```bash
pnpm build
```

## Tự kiểm tra (Self-Check)

- [ ] Mở `/dashboard/invoices/00000000-0000-0000-0000-000000000000/edit` (UUID hợp lệ nhưng không tồn tại): hiển thị giao diện `not-found.tsx` với thông báo `"Không tìm thấy hóa đơn"` và liên kết quay về danh sách.
- [ ] Mở `/dashboard/invoices/abc/edit`: hiển thị giao diện của `app/dashboard/error.tsx` kèm thông báo lỗi và nút `"Thử lại"`, không bị trang trắng.
- [ ] Để trống khách hàng và số tiền rồi gửi form: lỗi tiếng Việt hiển thị đúng dưới từng trường tương ứng, liên kết qua `aria-describedby` và vùng thông báo có `aria-live="polite"`; database không có thêm dòng nào.
- [ ] Chỉ dùng phím `Tab` đi qua toàn bộ form: di chuyển được tới ô chọn khách hàng (`<label>` gắn `htmlFor`/`id`), ô số tiền (`<label>` gắn `htmlFor`/`id`), nhóm trạng thái (`<fieldset>` có `<legend>`) và nút gửi (khi gửi hiện `"Đang lưu..."` và bị vô hiệu hóa).
- [ ] Mở cửa sổ ẩn danh vào `/dashboard` hoặc `/dashboard/invoices`: `proxy.ts` chuyển hướng về `/login`; đăng nhập sai hiển thị một thông báo lỗi chung; đăng nhập đúng (`user@nextmail.com` / `123456`) tạo cookie `httpOnly` qua `jose` và chuyển tới `/dashboard`; đã đăng nhập mà mở `/login` thì chuyển tới `/dashboard`.
- [ ] Bấm `"Đăng xuất"` trên menu dashboard: xóa session và quay về `/login`, mở lại `/dashboard/invoices` bị chuyển về `/login`.
- [ ] File `db.sql` đã lưu đầy đủ câu lệnh SQL ở thư mục gốc; `README.md` đã có link Vercel, tên biến môi trường và tài khoản mẫu; `.env.local` không bị đưa lên GitHub.
