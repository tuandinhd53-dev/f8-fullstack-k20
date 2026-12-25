import express from "express";
import bookRouter from "./routes/book.route.js";
import { pool } from "./db.js";

const port = 8080;

const app = express();

app.use(express.json());

app.use("/books", bookRouter);

// Xử lý URL không tồn tại
app.use((req, res) => {
    res.status(404).json({ message: "Không tìm thấy đường dẫn" });
});

// Xử lý lỗi server
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ message: "Lỗi server" });
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

// Xử lý việc tắt server khi người dùng nhấn Ctrl + C
process.on("SIGINT", async () => {
    console.log("Server shutting down...");

    // Đóng các kết nối PostgreSQL đang được quản lý bởi pool
    await pool.end();

    // Thoát tiến trình Node.js với mã 0 (thoát thành công)
    process.exit(0);
});
