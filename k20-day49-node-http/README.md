# K20 Day 49 — Quản lý Tủ sách với Node.js thuần

Ứng dụng nhỏ quản lý tủ sách xây dựng bằng Node.js thuần (không dùng Express), thực hành CommonJS (`.cjs`), ES Modules (`.mjs`), các module tích hợp (`node:fs/promises`, `node:path`, `node:os`, `node:http`) và phân tích URL với `URL` / `searchParams`.

## Cấu trúc thư mục

```text
k20-day49-node-http/
├── data/
│   └── books.json      # Dữ liệu danh sách sách mẫu
├── format.cjs          # Định dạng sách (CommonJS)
├── format.mjs          # Định dạng sách (ES Modules)
├── demo.cjs            # Chạy thử format.cjs và in ngày hôm nay (DD/MM/YYYY)
├── demo.mjs            # Chạy thử format.mjs
├── report.cjs          # Đọc dữ liệu sách, ghi báo cáo ra thư mục tạm và xử lý lỗi ENOENT
├── server.js           # HTTP server thuần lắng nghe cổng 3000
├── .gitignore
├── package.json
└── README.md
```

## Yêu cầu môi trường

- **Node.js** (phiên bản hỗ trợ `node:` prefix và ESM, khuyến nghị Node.js 18+)
- **pnpm** (hoặc **npm**)

## Cài đặt

1. Clone repository về máy:

    ```bash
    git clone https://github.com/tuandinhd53-dev/f8-fullstack-k20/k20-day49-node-http.git
    cd k20-day49-node-http
    ```

2. Cài đặt các gói phụ thuộc:
    ```bash
    pnpm install
    # hoặc
    npm install
    ```

## Cách chạy từng phần

1. **Module CommonJS, ES Modules và ngày giờ:**

    ```bash
    node demo.cjs
    node demo.mjs
    ```

2. **Module tích hợp, thao tác file và hệ điều hành (`report.cjs`):**

    ```bash
    node report.cjs
    ```

    Chạy từ thư mục cha của dự án:

    ```bash
    cd ..
    node k20-day49-node-http/report.cjs
    cd k20-day49-node-http
    ```

3. **URL và HTTP Server thuần (`server.js`):**
    ```bash
    node server.js
    ```
    Các endpoint hỗ trợ tại `http://localhost:3000`:
    - `GET /`: Trả về HTML có tiêu đề `"Tủ sách"` (`Content-Type: text/html; charset=utf-8`).
    - `GET /books`: Trả về JSON toàn bộ danh sách sách (`Content-Type: application/json; charset=utf-8`).
    - `GET /books?keyword=<từ_khóa>`: Lọc sách có `title` chứa từ khóa (không phân biệt hoa/thường).
    - `GET /client`: Trả về JSON `{"client": "<giá trị header X-Client>"}` hoặc `{"client": null}` nếu không có header `X-Client`.
    - Các đường dẫn hoặc phương thức khác: Trả về status `404`.

## Tự kiểm tra

1. Chạy `node demo.cjs` và `node demo.mjs` -> cùng in định dạng `<title> - <author>` (và ngày hôm nay dạng `DD/MM/YYYY`).
2. Chạy `node ../k20-day49-node-http/report.cjs` từ thư mục cha -> đọc đủ 3 sách, ghi và đọc lại file báo cáo trong thư mục tạm kèm tên hệ điều hành.
3. Đổi tên tạm `data/books.json` rồi chạy `node report.cjs` -> in mã lỗi `ENOENT` và không hiển thị stack trace (nhớ đổi lại tên `data/books.json` sau khi kiểm tra).
4. Chạy `node server.js` và kiểm tra bằng `curl`:
    ```bash
    curl -i "http://localhost:3000/books?keyword=l%C3%A3o"
    curl -i http://localhost:3000/books
    curl -i http://localhost:3000/khong-co
    curl -H "X-Client: postman" http://localhost:3000/client
    ```
