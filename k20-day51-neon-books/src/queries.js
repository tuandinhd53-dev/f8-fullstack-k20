import { pool } from "./db.js";

try {
  // 1. Lấy toàn bộ sách, sắp xếp theo id
  console.log("\n1. Danh sách toàn bộ sách");
  const allBooks = await pool.query("SELECT * FROM books ORDER BY id");
  console.log(allBooks.rows);

  // 2. Lấy title và pages của sách trên 200 trang, giảm dần theo pages
  console.log("\n2. Sách trên 200 trang (nhiều trang nhất đứng đầu)");
  const longBooks = await pool.query(
    "SELECT title, pages FROM books WHERE pages > 200 ORDER BY pages DESC"
  );
  console.log(longBooks.rows);

  // 3. Tìm sách theo từ khóa (mặc định 'sql'), tham số hóa để tránh nối chuỗi SQL
  console.log("\n3. Tìm sách theo từ khóa");
  const keyword = process.argv[2] ?? "sql";
  const searchedBooks = await pool.query(
    "SELECT * FROM books WHERE title ILIKE $1 ORDER BY id ASC",
    [`%${keyword}%`]
  );
  console.log("Từ khóa:", keyword);
  console.log(searchedBooks.rows);

  // 4. Thêm sách mới và dùng RETURNING * để giữ nguyên id cho bước 5 và 6
  console.log("\n4. Thêm sách mới");
  const insertedBook = await pool.query(
    "INSERT INTO books (title, author, pages) VALUES ($1, $2, $3) RETURNING *",
    ["Node.js Handbook", "David Flanagan", 350]
  );
  const newBook = insertedBook.rows[0];
  if (!newBook) {
    throw new Error("Không nhận được bản ghi sau khi INSERT");
  }
  console.log(newBook);

  // 5. Cập nhật số trang của đúng bản ghi vừa tạo
  console.log("\n5. Sửa số trang của sách vừa thêm");
  const updatedBook = await pool.query(
    "UPDATE books SET pages = $1 WHERE id = $2 RETURNING *",
    [400, newBook.id]
  );
  console.log(updatedBook.rows[0]);

  // 6. Xóa đúng bản ghi vừa tạo rồi kiểm tra lại rowCount phải bằng 0
  console.log("\n6. Xóa sách vừa thêm và kiểm tra lại");
  const deletedBook = await pool.query(
    "DELETE FROM books WHERE id = $1 RETURNING *",
    [newBook.id]
  );
  console.log(deletedBook.rows[0]);

  const checkDeleted = await pool.query(
    "SELECT id FROM books WHERE id = $1",
    [newBook.id]
  );
  console.log("rowCount sau khi xóa:", checkDeleted.rowCount);

  // 7. Cô lập lỗi CHECK bằng try/catch riêng để không làm gián đoạn các bước sau
  console.log("\n7. Thử thêm sách có pages = -5");
  try {
    await pool.query(
      "INSERT INTO books (title, author, pages) VALUES ($1, $2, $3)",
      ["Invalid Book", "Unknown", -5]
    );
  } catch (error) {
    console.log("Lỗi database:", error.message);
  }
} catch (error) {
  console.error("Lỗi thực thi queries:", error.message);
  process.exitCode = 1;
} finally {
  // Luôn đóng pool ở cuối để tránh treo tiến trình Node
  await pool.end();
}