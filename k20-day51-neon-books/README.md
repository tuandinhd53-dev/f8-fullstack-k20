# Day 51 - Neon PostgreSQL Books

## Giới thiệu

Bài tập xây dựng một kho sách nhỏ sử dụng PostgreSQL trên Neon thay cho dữ liệu lưu trong mảng RAM.

Project sử dụng Node.js, ES Modules và thư viện `pg` để kết nối database, thực thi SQL và thực hiện các thao tác CRUD bằng script Node.js.

## Công nghệ sử dụng

- Node.js
- PostgreSQL
- Neon
- pg (node-postgres)
- SQL
- ES Modules

## Cấu trúc project

```text
k20-day51-neon-books/
├── src/
│   ├── db.js
│   ├── setup.sql
│   ├── run-sql.js
│   └── queries.js
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Cài đặt

### 1. Clone repository

```bash
git clone https://github.com/tuandinhd53-dev/k20-day51-neon-books.git
cd k20-day51-neon-books
```

### 2. Cài đặt dependencies

```bash
npm install
```

### 3. Cấu hình biến môi trường

Tạo file `.env` từ file mẫu `.env.example`.

Git Bash:

```bash
cp .env.example .env
```

Mở file `.env` và thêm connection string của Neon PostgreSQL:

```env
DATABASE_URL=your_neon_connection_string
```

Không commit file `.env` hoặc connection string chứa thông tin xác thực lên GitHub.

## Chạy project

### 1. Tạo bảng và thêm dữ liệu mẫu

```bash
npm run db:setup
```

Lệnh chạy file `src/setup.sql` trên Neon PostgreSQL.

Kết quả mong đợi:

```text
Đã chạy src/setup.sql
```

### 2. Chạy các truy vấn SQL

```bash
npm run queries
```

Script thực hiện lần lượt:

1. Lấy toàn bộ sách và sắp xếp theo ID.
2. Lấy sách trên 200 trang, sắp xếp số trang giảm dần.
3. Tìm sách theo từ khóa, không phân biệt chữ hoa và chữ thường.
4. Thêm một cuốn sách mới.
5. Cập nhật số trang của sách vừa thêm.
6. Xóa sách vừa thêm và kiểm tra số dòng còn lại.
7. Thử thêm sách có số trang không hợp lệ để kiểm tra constraint của database.

### 3. Tìm sách theo từ khóa

Mặc định tìm sách có từ khóa `sql`:

```bash
npm run queries
```

Tìm sách theo từ khóa truyền vào:

```bash
npm run queries -- sql
```

Ví dụ tìm sách có tiêu đề chứa `zzz`:

```bash
npm run queries -- zzz
```

Truy vấn sử dụng tham số `$1` để truyền dữ liệu an toàn vào SQL.

## Tự kiểm tra

### 1. Kiểm tra dữ liệu trên Neon

Mở SQL Editor trên Neon và chạy:

```sql
SELECT * FROM books;
```

Kết quả mong đợi là 3 cuốn sách mẫu.

### 2. Kiểm tra tìm kiếm

```bash
npm run queries -- sql
npm run queries -- zzz
```

- `sql`: tìm thấy sách có chữ SQL trong tên.
- `zzz`: trả về mảng rỗng.

### 3. Kiểm tra CRUD

- Bản ghi thêm, sửa và xóa phải có cùng ID.
- Sau khi xóa, truy vấn lại phải có `rowCount = 0`.
- Sách có `pages = -5` phải bị database từ chối bởi constraint.

### 4. Kiểm tra dữ liệu sau khi chạy

Chạy `npm run queries` hai lần liên tiếp, sau đó trên Neon chạy:

```sql
SELECT * FROM books;
```

Kết quả vẫn chỉ có 3 cuốn sách mẫu.

### 5. Kiểm tra Git

```bash
git status
```

Đảm bảo file `.env` và thư mục `node_modules` không nằm trong danh sách file được commit.

## Mục tiêu bài tập

- Kết nối PostgreSQL trên Neon bằng Node.js và thư viện `pg`.
- Thực thi SQL từ file.
- Sử dụng parameterized queries với `$1`, `$2`, ...
- Thực hiện CRUD bằng PostgreSQL.
- Hiểu cách sử dụng `RETURNING`, `rowCount` và database constraints.
- Quản lý biến môi trường và bảo vệ thông tin kết nối database.
