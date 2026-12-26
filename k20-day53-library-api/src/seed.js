import { db } from "./db.js";
import { books } from "./db/schema.js";
import { pool } from "./db.js";

const seedBooks = [
    { title: "Node.js Fundamentals", author: "John Smith", price: 250 },
    { title: "Node.js Backend Development", author: "David Lee", price: 300 },
    { title: "Learning Node.js", author: "Mark Brown", price: 200 },
    { title: "JavaScript Essentials", author: "Jane Doe", price: 180 },
    { title: "React for Beginners", author: "Alex Nguyen", price: 220 },
    { title: "Web Development Basics", author: "Peter Tran", price: 150 },
];

async function seed() {
    const inserted = await db.insert(books).values(seedBooks).returning();

    console.log(`Đã thêm ${inserted.length} đầu sách mẫu.`);
}

seed()
    .catch((err) => {
        console.error("Lỗi khi seed dữ liệu:", err);
        process.exitCode = 1;
    })
    .finally(async () => {
        await pool.end();
    });
