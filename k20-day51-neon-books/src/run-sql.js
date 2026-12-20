import { readFileSync } from "node:fs";
import { pool } from "./db.js";

const file = process.argv[2] ?? "src/setup.sql";

try {
    const sql = readFileSync(file, "utf8");

    await pool.query(sql);

    console.log("Đã chạy", file);
} catch (error) {
    console.error("Lỗi:", error.message);
} finally {
    await pool.end();
}
