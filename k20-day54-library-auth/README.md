# Day 54 - Library API Authentication & Authorization

RESTful API quản lý thư viện sách, xây dựng bằng Node.js, Express, PostgreSQL và Drizzle ORM.

Project mở rộng từ Day53 Library API, bổ sung chức năng xác thực người dùng bằng JWT và phân quyền truy cập theo vai trò (`reader`, `librarian`).

## 1. Technologies

- Node.js
- Express.js
- PostgreSQL (Neon)
- Drizzle ORM
- Zod
- bcrypt
- jose (JWT)
- dotenv
- pnpm

## 2. Features

### Authentication

- Register tài khoản mới.
- Mã hóa mật khẩu bằng bcrypt trước khi lưu database.
- Kiểm tra email trùng lặp.
- Login bằng email và password.
- Tạo JWT Access Token với thời hạn 15 phút.
- Xác thực JWT bằng chữ ký và thời hạn token.
- Lấy thông tin người dùng hiện tại qua `/auth/me`.

### Authorization

Hệ thống có hai vai trò:

| Role | Permissions |
|---|---|
| `reader` | Xem danh sách và chi tiết sách |
| `librarian` | Xem, thêm, sửa và xóa sách |

Tài khoản đăng ký mới luôn có role mặc định là `reader`.

### Books API

- Lấy danh sách sách.
- Lấy thông tin sách theo ID.
- Thêm sách.
- Cập nhật sách.
- Xóa sách.

## 3. Installation

Clone repository:

```bash
git clone https://github.com/tuandinhd53-dev/f8-fullstack-k20.git
```

Di chuyển vào project:

```bash
cd f8-fullstack-k20/k20-day54-library-auth
```

Cài đặt dependencies:

```bash
pnpm install
```

## 4. Environment Variables

Tạo file `.env` từ `.env.example`:

```bash
cp .env.example .env
```

Cấu hình các biến môi trường trong file `.env`:

```env
DATABASE_URL=your_neon_database_url
JWT_SECRET=your_secure_random_secret
```

- `DATABASE_URL`: Connection string của PostgreSQL database.
- `JWT_SECRET`: Secret key dùng để ký và xác thực JWT.

Không commit file `.env` lên GitHub.

## 5. Database Migration

Generate migration:

```bash
pnpm db:generate
```

Run migration:

```bash
pnpm db:migrate
```

Database sử dụng hai bảng chính:

### users

| Column | Description |
|---|---|
| `id` | Primary key |
| `email` | Email duy nhất |
| `password_hash` | Mật khẩu đã hash |
| `role` | Vai trò, mặc định `reader` |
| `created_at` | Thời gian tạo tài khoản |

### books

Lưu trữ thông tin sách theo schema của project.

## 6. Run Server

Khởi động development server:

```bash
pnpm dev
```

Server mặc định chạy tại:

```text
http://localhost:3000
```

## 7. API Endpoints

Base URL:

```text
http://localhost:3000
```

### Authentication

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/auth/register` | Đăng ký tài khoản | Public |
| POST | `/auth/login` | Đăng nhập | Public |
| GET | `/auth/me` | Lấy thông tin người dùng hiện tại | Authenticated |

#### Register

```http
POST /auth/register
Content-Type: application/json
```

Request body:

```json
{
  "email": "test@gmail.com",
  "password": "12345678"
}
```

Successful response: `201 Created`

```json
{
  "id": 1,
  "email": "test@gmail.com",
  "role": "reader"
}
```

Các trường hợp lỗi:

- `400 Bad Request`: Thiếu email hoặc password không hợp lệ.
- `409 Conflict`: Email đã tồn tại.

#### Login

```http
POST /auth/login
Content-Type: application/json
```

Request body:

```json
{
  "email": "test@gmail.com",
  "password": "12345678"
}
```

Successful response: `200 OK`

```json
{
  "accessToken": "your_access_token"
}
```

Các trường hợp lỗi:

- `400 Bad Request`: Dữ liệu đầu vào không hợp lệ.
- `401 Unauthorized`: Email hoặc password không chính xác.

#### Get Current User

```http
GET /auth/me
Authorization: Bearer <accessToken>
```

Successful response: `200 OK`

Trả về thông tin người dùng hiện tại, không bao gồm password hash.

### Books

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/books` | Lấy danh sách sách | Public |
| GET | `/books/:id` | Lấy chi tiết sách | Public |
| POST | `/books` | Thêm sách | Librarian |
| PATCH | `/books/:id` | Cập nhật sách | Librarian |
| DELETE | `/books/:id` | Xóa sách | Librarian |

Các request thay đổi dữ liệu yêu cầu JWT hợp lệ và role `librarian`.

Header:

```http
Authorization: Bearer <accessToken>
```

Request body của Books API phải tuân theo schema sách được định nghĩa trong project.

## 8. Authentication & Authorization Flow

1. User đăng ký tài khoản.
2. Password được hash bằng bcrypt trước khi lưu database.
3. User đăng nhập bằng email và password.
4. Server kiểm tra thông tin đăng nhập.
5. Server tạo JWT chứa `id` và `role`, thời hạn 15 phút.
6. Client gửi JWT trong Authorization Header.
7. `requireAuth` xác thực token.
8. `requireRoles` kiểm tra quyền truy cập.
9. Server xử lý request nếu người dùng có đủ quyền.

## 9. HTTP Status Codes

| Status | Meaning |
|---|---|
| `200` | OK |
| `201` | Created |
| `400` | Bad Request |
| `401` | Unauthorized |
| `403` | Forbidden |
| `404` | Not Found |
| `409` | Conflict |
| `500` | Internal Server Error |

## 10. Security

- Password được hash bằng bcrypt.
- Không trả về password hash trong API response.
- Không cho phép người dùng tự đăng ký với role `librarian`.
- JWT được xác thực bằng chữ ký.
- Access Token có thời hạn 15 phút.
- API thay đổi dữ liệu sách yêu cầu quyền `librarian`.
- Không commit `.env`, database credentials hoặc JWT secret lên GitHub.

## 11. Project Structure

```text
k20-day54-library-auth/
├── src/
│   ├── db/
│   │   └── schema.js
│   ├── middlewares/
│   │   └── auth.middleware.js
│   ├── routes/
│   │   ├── auth.route.js
│   │   └── book.route.js
│   ├── utils/
│   │   └── jwt.js
│   └── server.js
├── drizzle/
├── .env.example
├── .gitignore
├── drizzle.config.js
├── package.json
├── pnpm-lock.yaml
└── README.md
```

---

**Author:** [tuandinhd53-dev](https://github.com/tuandinhd53-dev)

**Repository:** [f8-fullstack-k20](https://github.com/tuandinhd53-dev/f8-fullstack-k20)