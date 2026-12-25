# Day52 - Books API

RESTful API quản lý sách sử dụng Node.js, Express, Drizzle ORM và Neon PostgreSQL.

## Tech Stack

- Node.js
- Express 5
- PostgreSQL (Neon)
- Drizzle ORM
- Drizzle Kit
- Zod
- pg
- dotenv

## Requirements

- Node.js
- npm
- Tài khoản Neon PostgreSQL

## Installation

Clone repository:

```bash
git clone https://github.com/tuandinhd53-dev/k20-day52-books-api.git
cd k20-day52-books-api
```

Install dependencies:

```bash
npm install
```

Tạo file `.env` từ `.env.example` và cấu hình kết nối database:

```env
DATABASE_URL=postgresql://user:password@host/dbname?sslmode=require
```

## Database Migration

Tạo migration ban đầu:

```bash
npx drizzle-kit generate --name create-books
```

Chạy migration:

```bash
npx drizzle-kit migrate
```

Tạo migration thêm quantity:

```bash
npx drizzle-kit generate --name add-quantity
```

Chạy migration:

```bash
npx drizzle-kit migrate
```

## Run Server

Chạy server ở chế độ development:

```bash
npm run dev
```

Server chạy tại:

```text
http://localhost:8080
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/books` | Lấy danh sách sách |
| GET | `/books/:id` | Lấy sách theo ID |
| POST | `/books` | Thêm sách |
| PATCH | `/books/:id` | Cập nhật sách |
| DELETE | `/books/:id` | Xóa sách |

### Query Parameters

- `page`: Trang hiện tại, mặc định `1`
- `limit`: Số lượng sách mỗi trang, mặc định `5`
- `sort`: Sắp xếp theo ID `asc` hoặc `desc`
- `q`: Tìm kiếm theo tên sách

Ví dụ:

```text
GET /books?page=1&limit=5&sort=asc&q=sql
```

## Notes

- File `.env` chứa thông tin kết nối database và không được commit lên GitHub.
- `node_modules` không được commit lên GitHub.
- File `.env.example` chỉ chứa tên biến môi trường, không chứa thông tin kết nối thực tế.
