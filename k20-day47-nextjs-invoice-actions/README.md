# Day 47 - Next.js Invoice Actions

Ứng dụng quản lý hóa đơn được xây dựng bằng **Next.js**, **TypeScript**, **Tailwind CSS** và **Neon PostgreSQL**. Bài tập áp dụng Server Actions để thực hiện các chức năng tạo, chỉnh sửa và xóa hóa đơn.

## Demo

- **Live Demo:** https://k20-day47-nextjs-invoice-actions-two.vercel.app/


## Công nghệ sử dụng

- Next.js
- React
- TypeScript
- Tailwind CSS
- Neon PostgreSQL
- `@neondatabase/serverless`
- Zod

## Chức năng

### Dashboard
- Hiển thị dữ liệu tổng quan.
- Hiển thị dữ liệu khách hàng và hóa đơn từ Neon PostgreSQL.

### Quản lý hóa đơn
- Hiển thị danh sách hóa đơn.
- Tìm kiếm hóa đơn theo tên khách hàng.
- Phân trang danh sách hóa đơn.
- Tạo hóa đơn mới.
- Chỉnh sửa thông tin hóa đơn.
- Xóa hóa đơn.

### Validation
Sử dụng Zod để kiểm tra dữ liệu trước khi thao tác với database:

- `customerId`: Số nguyên dương.
- `amount`: Ép kiểu số và phải lớn hơn 0.
- `status`: Chỉ chấp nhận `pending` hoặc `paid`.

## Routes

| Route | Mô tả |
|---|---|
| `/dashboard` | Trang tổng quan |
| `/dashboard/invoices` | Danh sách hóa đơn |
| `/dashboard/invoices/create` | Tạo hóa đơn |
| `/dashboard/invoices/[id]/edit` | Chỉnh sửa hóa đơn |
| `/dashboard/customers` | Danh sách khách hàng |

## Server Actions

Các Server Actions được triển khai trong `app/actions.ts`:

| Action | Chức năng |
|---|---|
| `createInvoice(formData)` | Validate và tạo hóa đơn mới |
| `updateInvoice(id, formData)` | Validate và cập nhật hóa đơn theo ID |
| `deleteInvoice(id)` | Xóa hóa đơn theo ID |

Các thao tác sử dụng `revalidatePath("/dashboard/invoices")` để cập nhật dữ liệu danh sách.

- Create và Update: Revalidate rồi redirect về danh sách hóa đơn.
- Delete: Revalidate và giữ nguyên trang danh sách.

## Database

Sử dụng Neon PostgreSQL với hai bảng chính:

- `customers`: Lưu thông tin khách hàng.
- `invoices`: Lưu thông tin hóa đơn.

**Schema ID:**
- `customers.id`: INTEGER.
- `invoices.id`: UUID, tự động sinh bằng `uuid_generate_v4()`.
- `invoices.customer_id`: INTEGER, tham chiếu đến `customers.id`.

Dữ liệu mẫu được kế thừa từ bài Day 46.

## Tự kiểm tra (Testing Checklist)

### 1. Kiểm tra tạo hóa đơn
- [ ] Tạo một hóa đơn mới với khách hàng, số tiền và trạng thái hợp lệ.
- [ ] Sau khi tạo thành công, ứng dụng chuyển về `/dashboard/invoices`.
- [ ] Hóa đơn mới xuất hiện trong danh sách và được sắp xếp theo ngày.
- [ ] Kiểm tra dữ liệu thực tế trong Neon SQL Editor:

```sql
SELECT * FROM invoices
ORDER BY date DESC
LIMIT 1;
```

### 2. Kiểm tra sửa hóa đơn
- [ ] Chọn một hóa đơn và mở trang chỉnh sửa.
- [ ] Form hiển thị đúng dữ liệu cũ của hóa đơn.
- [ ] Thay đổi thông tin và lưu thành công.
- [ ] Danh sách cập nhật đúng hóa đơn đã sửa.
- [ ] Không tạo thêm bản ghi hóa đơn mới.

### 3. Kiểm tra xóa hóa đơn
- [ ] Chọn một hóa đơn và nhấn nút Xóa.
- [ ] Hóa đơn biến mất khỏi danh sách.
- [ ] Ứng dụng vẫn ở trang danh sách, không redirect.
- [ ] Kiểm tra số lượng bản ghi trong Neon SQL Editor trước và sau khi xóa:

```sql
SELECT COUNT(*) FROM invoices;
```

Số lượng bản ghi phải giảm đúng 1.

### 4. Kiểm tra dữ liệu không hợp lệ
- [ ] Để trống khách hàng khi tạo hoặc sửa hóa đơn.
- [ ] Nhập số tiền âm.
- [ ] Xác nhận ứng dụng không lưu dữ liệu không hợp lệ.
- [ ] Kiểm tra Zod từ chối dữ liệu sai.

**Lưu ý:** Theo phạm vi bài học, dữ liệu không hợp lệ có thể dừng ở màn hình lỗi do Zod từ chối. Chưa yêu cầu xây dựng giao diện hiển thị lỗi validation riêng.

## Cài đặt và chạy dự án

### 1. Clone repository

```bash
git clone YOUR_GITHUB_REPO_URL
cd k20-day47-nextjs-invoice-actions
```

### 2. Cài đặt dependencies

```bash
pnpm install
```

### 3. Cấu hình môi trường

Tạo file `.env.local` tại thư mục gốc:

```env
DATABASE_URL=your_neon_database_connection_string
```

Thay `your_neon_database_connection_string` bằng connection string của Neon PostgreSQL.

**Lưu ý:** Không commit hoặc đẩy file `.env.local` lên GitHub vì chứa thông tin kết nối database.

### 4. Chạy ứng dụng

```bash
pnpm dev
```

Mở trình duyệt tại:

```text
http://localhost:3000
```

### 5. Build production

```bash
pnpm build
pnpm start
```

## Deployment

Ứng dụng được triển khai trên **Vercel** và sử dụng Neon PostgreSQL làm database.

Cần cấu hình biến môi trường `DATABASE_URL` trong phần Environment Variables của Vercel để ứng dụng kết nối được với Neon PostgreSQL.

- **Live Demo:** https://k20-day47-nextjs-invoice-actions-two.vercel.app/

---

**Day 47 - F8 Full Stack**