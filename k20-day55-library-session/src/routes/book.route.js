import { Router } from "express";
import { books } from "../db/schema.js";
import { db } from "../db.js";
import { asc, ilike, eq } from "drizzle-orm";
import {
    createBookSchema,
    updateBookSchema,
} from "../validators/book.validators.js";

import { requireAuth, requireRoles } from "../middlewares/auth.js";

const router = Router();

const librarianOnly = [requireAuth, requireRoles("librarian")];

// Parse query string thành số nguyên dương, trả về null nếu không hợp lệ
function parseQueryInt(value, defaultValue) {
    if (value === undefined) return defaultValue;

    // Chỉ chấp nhận chuỗi chứa số nguyên dương
    if (typeof value !== "string" || !/^[1-9]\d*$/.test(value)) {
        return null;
    }

    // Trả về chuỗi chuyển thành number
    return Number(value);
}

// GET /books?page=1&limit=5&sort=asc&q=sql
// Lấy danh sách sách, hỗ trợ tìm kiếm, sắp xếp và phân trang
router.get("/", async (req, res, next) => {
    try {
        // Lấy query parameters
        const { page, limit, q } = req.query;

        // Chuyển sang số
        const pageNum = parseQueryInt(page, 1);
        const limitNum = parseQueryInt(limit, 5);

        // Kiểm tra page và limit hợp lệ
        if (pageNum === null || limitNum === null || limitNum > 100) {
            return res
                .status(400)
                .json({ message: "Page hoặc limit không hợp lệ" });
        }

        // Tính phân trang
        const offset = (pageNum - 1) * limitNum;

        // Validate keyword
        if (q !== undefined && typeof q !== "string") {
            return res.status(400).json({
                message: "Query q không hợp lệ",
            });
        }

        // Kiểm tra q có phải chuỗi không
        const keyword = typeof q === "string" ? q.trim() : "";

        // Truy vấn db
        const rows = await db
            .select()
            .from(books)
            .where(keyword ? ilike(books.title, `%${keyword}%`) : undefined)
            .limit(limitNum)
            .offset(offset)
            .orderBy(asc(books.id));

        res.status(200).json(rows);
    } catch (error) {
        next(error);
    }
});

router.get("/:id", async (req, res, next) => {
    try {
        const id = parseQueryInt(req.params.id, null);

        if (id === null) {
            return res.status(400).json({ message: "ID không hợp lệ" });
        }

        // Tìm sách có ID tương ứng trong database
        const [book] = await db.select().from(books).where(eq(books.id, id));

        // Không tìm thấy sách thì trả về 404
        if (!book) {
            return res.status(404).json({ message: "Không tìm thấy sách" });
        }

        res.status(200).json(book);
    } catch (error) {
        next(error);
    }
});

// POST /books
router.post("/", librarianOnly, async (req, res, next) => {
    try {
        // Lấy dữ liệu client gửi lên trong req.body
        // Dùng Zod kiểm tra dữ liệu theo createBookSchema
        const result = createBookSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                message: "Dữ liệu sách không hợp lệ",
            });
        }

        // Lấy dữ liệu đã được Zod kiểm tra và xử lý
        const data = result.data;

        // Thêm dữ liệu vào bảng books
        const [book] = await db.insert(books).values(data).returning();

        // Trả về sách vừa tạo với HTTP 201 Created
        res.status(201).json(book);
    } catch (error) {
        next(error);
    }
});

// PATCH /books/:id
router.patch("/:id", librarianOnly, async (req, res, next) => {
    try {
        // Lấy ID từ URL và validate ID
        const id = parseQueryInt(req.params.id, null);

        if (id === null) {
            return res.status(400).json({
                message: "ID không hợp lệ",
            });
        }

        // Validate body bằng updateBookSchema
        const result = updateBookSchema.safeParse(req.body);

        // Nếu dữ liệu không hợp lệ trả 400
        if (!result.success) {
            return res.status(400).json({
                message: "Dữ liệu cập nhật không hợp lệ",
            });
        }

        const data = result.data;

        // Kiểm tra object có rỗng không
        // PATCH phải có ít nhất một field để cập nhật
        // Object.keys(data) lấy danh sách tên thuộc tính
        if (Object.keys(data).length === 0) {
            return res.status(400).json({
                message: "Không có dữ liệu để cập nhật",
            });
        }

        // Cập nhật sách trong database
        const [book] = await db
            .update(books)
            .set(data)
            .where(eq(books.id, id))
            .returning();

        // Nếu không có bản ghi được cập nhật thì ID không tồn tại
        if (!book) {
            return res.status(404).json({
                message: "Không tìm thấy sách",
            });
        }

        return res.status(200).json(book);
    } catch (error) {
        next(error);
    }
});

// DELETE /books/:id
router.delete("/:id", librarianOnly, async (req, res, next) => {
    try {
        // Lấy ID từ URL và validate
        const id = parseQueryInt(req.params.id, null);

        if (id === null) {
            return res.status(400).json({
                message: "ID không hợp lệ",
            });
        }

        // Xóa sách có ID tương ứng trong database
        // returning() trả về bản ghi vừa bị xóa
        const [book] = await db
            .delete(books)
            .where(eq(books.id, id))
            .returning();

        // Không có bản ghi bị xóa nghĩa là sách không tồn tại
        if (!book) {
            return res.status(404).json({
                message: "Không tìm thấy sách",
            });
        }

        // HTTP 204 No Content nghĩa là xóa thành công
        // Không trả JSON hoặc body
        res.status(204).send();
    } catch (error) {
        next(error);
    }
});

export default router;
