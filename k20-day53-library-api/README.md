# Day 53 – Library Books API

REST API quản lý danh mục sách được xây dựng bằng Node.js, Express, PostgreSQL và Drizzle ORM. Sử dụng Zod để validate dữ liệu đầu vào và bcrypt để thực hành băm, xác minh mật khẩu.

## 1. Công nghệ sử dụng

- Node.js
- Express 5
- PostgreSQL
- Drizzle ORM
- Drizzle Kit
- Zod
- bcrypt
- dotenv

## 2. Cài đặt

Clone repository:

```bash
git clone https://github.com/tuandinhd53-dev/k20-day53-library-api.git
cd k20-day53-library-api
```

Cài đặt dependencies:

```bash
pnpm install
```

Tạo file `.env` từ `.env.example`:

```bash
cp .env.example .env
```

Cấu hình biến môi trường trong file `.env`:

```env
DATABASE_URL=your_postgresql_connection_string
```

`DATABASE_URL` là connection string dùng để kết nối đến PostgreSQL.

**Lưu ý:** Không commit file `.env` hoặc `node_modules` lên GitHub.

## 3. Database và Migration

Sinh migration từ schema Drizzle:

```bash
pnpm db:generate
```

Chạy migration để tạo bảng trong PostgreSQL:

```bash
pnpm db:migrate
```

Các file migration được lưu trong thư mục `drizzle/`.

## 4. Seed dữ liệu mẫu

Chạy script seed:

```bash
node src/seed.js
```

Dữ liệu mẫu gồm ít nhất 6 đầu sách, trong đó có ít nhất 3 tên sách chứa từ `Node`.

## 5. Khởi động server

```bash
pnpm dev
```

Server chạy tại:

```text
http://localhost:3000
```

## 6. Schema books

| Trường    | Kiểu dữ liệu     | Mô tả                            |
| --------- | ---------------- | -------------------------------- |
| id        | Serial / Integer | Khóa chính tự tăng               |
| title     | Text             | Tên sách                         |
| author    | Text             | Tác giả                          |
| price     | Integer          | Giá sách, không âm               |
| createdAt | Timestamp        | Thời điểm tạo, mặc định hiện tại |

## 7. API Endpoints

### GET /books

Lấy danh sách sách, hỗ trợ tìm kiếm và phân trang.

```http
GET /books?q=node&page=1&limit=2
```

- `q`: tìm theo một phần tên sách, không phân biệt hoa thường.
- `page`: số trang, mặc định `1`.
- `limit`: số bản ghi mỗi trang, mặc định `5`.
- Sắp xếp theo `id` tăng dần.
- Trả về mảng sách, nếu không có kết quả trả `[]`.

### GET /books/:id

Lấy thông tin sách theo ID.

```http
GET /books/1
```

- `200`: tìm thấy sách.
- `400`: ID không hợp lệ.
- `404`: không tồn tại sách tương ứng.

### POST /books

Tạo sách mới.

```http
POST /books
Content-Type: application/json
```

Request body:

```json
{
    "title": "Node thực hành",
    "author": "Mai An",
    "price": 120000
}
```

Response `201 Created`:

```json
{
    "id": 7,
    "title": "Node thực hành",
    "author": "Mai An",
    "price": 120000,
    "createdAt": "2026-12-26T04:00:00.000Z"
}
```

ID và thời điểm tạo được sinh tự động bởi database.

### PATCH /books/:id

Cập nhật một hoặc nhiều trường của sách.

```http
PATCH /books/1
Content-Type: application/json
```

Request body:

```json
{
    "price": 0
}
```

Chỉ cập nhật trường được gửi. Các trường còn lại giữ nguyên.

- `200`: cập nhật thành công.
- `400`: ID hoặc dữ liệu không hợp lệ, body không có trường được hỗ trợ.
- `404`: không tồn tại sách.

### DELETE /books/:id

Xóa sách theo ID.

```http
DELETE /books/1
```

- `204`: xóa thành công, không trả body.
- `400`: ID không hợp lệ.
- `404`: không tồn tại sách.

## 8. Băm và xác minh mật khẩu bằng bcrypt

Chạy script:

```bash
node src/bcrypt.js
```

Script thực hiện:

- Băm cùng một mật khẩu hai lần.
- Kiểm tra hai mã băm có khác nhau hay không.
- Dùng `bcrypt.compare()` kiểm tra mật khẩu đúng.
- Dùng `bcrypt.compare()` kiểm tra mật khẩu sai.

Kết quả mong đợi:

```text
Hai mã băm khác nhau: true
Mật khẩu đúng khớp: true
Mật khẩu sai khớp: false
```

bcrypt sử dụng salt ngẫu nhiên nên cùng một mật khẩu có thể tạo ra các hash khác nhau. Khi xác minh, bcrypt kiểm tra mật khẩu nhập vào với hash đã lưu, không giải mã hash để khôi phục mật khẩu gốc.

## 9. Tự kiểm tra

- [ ] Chạy migration trên database PostgreSQL trống.
- [ ] POST tạo sách mới và GET đọc lại sách theo ID trả về.
- [ ] GET `/books?q=node&limit=2&page=1` và trang 2, kiểm tra kết quả lọc và ID không lặp.
- [ ] PATCH cập nhật `price: 0`, các trường còn lại giữ nguyên.
- [ ] DELETE sách vừa tạo và GET lại trả `404`.
- [ ] GET `/books?page=0` trả `400`.
- [ ] Chạy script bcrypt, hai hash khác nhau, mật khẩu đúng trả `true`, mật khẩu sai trả `false`.

## 10. Environment

File `.env.example`:

```env
DATABASE_URL=postgresql://user:password@host/dbname?sslmode=require
```

Không đưa thông tin kết nối database thật lên repository công khai.
