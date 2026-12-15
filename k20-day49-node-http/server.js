const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");

const port = 3000;
const booksPath = path.join(__dirname, "data", "books.json");

// Gửi JSON response
function sendJson(res, statusCode, body) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json; charset=utf-8",
    });
    res.end(JSON.stringify(body));
}

// Gửi HTML response
function sendHtml(res, statusCode, html) {
    res.writeHead(statusCode, {
        "Content-Type": "text/html; charset=utf-8",
    });

    res.end(html);
}

const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://localhost:${port}`);
    const { pathname, searchParams } = url;

    // Chỉ hỗ trợ GET
    if (req.method !== "GET") {
        return sendJson(res, 404, {
            message: "Route not found",
        });
    }

    // GET

    if (req.method === "GET" && pathname === "/") {
        const html = `<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <title>Tủ sách</title>
</head>
<body>
    <h1>Tủ sách</h1>
    <p>Ứng dụng quản lý tủ sách bằng Node.js.</p>
</body>
</html>`;

        return sendHtml(res, 200, html);
    }

    // GET /books?keyword=...

    if (url.pathname === "/books") {
        try {
            const keyword = searchParams.get("keyword");
            const books = JSON.parse(await fs.readFile(booksPath), "utf8");

            const filterBooks = keyword
                ? books.filter((book) => {
                      return book.title
                          .toLowerCase()
                          .includes(keyword.toLowerCase());
                  })
                : books;
            return sendJson(res, 200, filterBooks);
        } catch (error) {
            console.error(error);

            return sendJson(res, 500, {
                message: "Internal Server Error",
            });
        }
    }

    // GET /client trả JSON {"client": ...}

    if (url.pathname === "/client") {
        const client = req.headers["x-client"] ?? null;
        return sendJson(res, 200, { client });
    }

    // Route không tồn tại
    return sendJson(res, 404, {
        message: "Route not found",
    });
});

// chạy server
server.listen(port, () => {
    console.log("Server running at http://localhost:3000");
});
