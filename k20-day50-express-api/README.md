# Day 50 - Express.js Movies REST API

## Giới thiệu

Bài tập Day 50 thuộc Module Node.js & Express.js trong chương trình Fullstack tại F8.

Xây dựng REST API quản lý danh sách phim bằng Express.js, sử dụng dữ liệu lưu trong bộ nhớ (in-memory), thực hành routing, middleware, CRUD, validation và error handling.

## Công nghệ sử dụng

- Node.js
- Express.js 5
- JavaScript
- REST API
- JSON

## Cài đặt và chạy dự án

### 1. Clone repository

```bash
git clone https://github.com/tuandinhd53-dev/k20-day50-express-api.git
```

### 2. Di chuyển vào thư mục dự án

```bash
cd k20-day50-express-api
```

### 3. Cài đặt dependencies

```bash
npm install
```

### 4. Khởi chạy server

```bash
node server.js
```

Server chạy tại:

http://localhost:3000

## Chức năng

- Trả về trang HTML giới thiệu kho phim.
- Lấy danh sách phim.
- Tìm kiếm phim theo tiêu đề, không phân biệt chữ hoa và chữ thường.
- Lấy thông tin phim theo ID.
- Thêm phim mới với ID tự động.
- Cập nhật thông tin phim.
- Xóa phim theo ID.
- Validate dữ liệu đầu vào.
- Middleware ghi log HTTP method và URL.
- Xử lý lỗi server tập trung.
- Trả về 404 khi không tìm thấy phim hoặc route.

## API Endpoints

| Method | Endpoint | Mô tả | Status |
|---|---|---|---|
| GET | `/` | Trang chủ Kho phim | 200 |
| GET | `/movies` | Lấy danh sách phim | 200 |
| GET | `/movies?title=mai` | Tìm phim theo tiêu đề | 200 |
| GET | `/movies/:id` | Lấy phim theo ID | 200 / 404 |
| POST | `/movies` | Thêm phim mới | 201 / 400 |
| PUT | `/movies/:id` | Cập nhật phim | 200 / 400 / 404 |
| DELETE | `/movies/:id` | Xóa phim | 204 / 404 |
| GET | `/boom` | Kiểm tra xử lý lỗi server | 500 |

## Cấu trúc dữ liệu phim

```json
{
  "id": 1,
  "title": "Mắt Biếc",
  "year": 2019
}
```

## Validation

Dữ liệu khi tạo hoặc cập nhật phim phải đáp ứng:

- `title` là chuỗi và không được rỗng.
- `year` là số nguyên.
- `year` phải từ 1888 trở lên.

Nếu dữ liệu không hợp lệ, API trả về HTTP 400 cùng thông báo lỗi JSON.

## Ví dụ sử dụng API

### Lấy danh sách phim

```bash
curl -i http://localhost:3000/movies
```

### Tìm phim theo tiêu đề

```bash
curl -i "http://localhost:3000/movies?title=mai"
```

### Thêm phim

```bash
curl -i -X POST http://localhost:3000/movies \
-H "Content-Type: application/json" \
-d '{"title":"Lật Mặt","year":2015}'
```

### Cập nhật phim

```bash
curl -i -X PUT http://localhost:3000/movies/1 \
-H "Content-Type: application/json" \
-d '{"title":"Mắt Biếc (bản sửa)","year":2019}'
```

### Xóa phim

```bash
curl -i -X DELETE http://localhost:3000/movies/2
```

## Error Handling

- HTTP 400: Dữ liệu đầu vào không hợp lệ.
- HTTP 404: Không tìm thấy phim hoặc đường dẫn.
- HTTP 500: Lỗi server, trả thông báo chung và không tiết lộ stack trace cho client.

## Hạn chế

Dữ liệu phim được lưu trong mảng JavaScript ở bộ nhớ RAM, chưa sử dụng database.

Dữ liệu mới thêm, cập nhật hoặc xóa sẽ mất khi server khởi động lại.

