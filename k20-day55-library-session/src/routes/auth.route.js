import { Router } from "express";
import { users } from "../db/schema.js";
import { eq } from "drizzle-orm";
import { db } from "../db.js";
import bcrypt from "bcrypt";
import { registerSchema } from "../validators/auth.validators.js";
import { signAccessToken } from "../utils/jwt.js";
import { requireAuth } from "../middlewares/auth.js";

const router = Router();

router.post("/register", async (req, res, next) => {
    try {
        // Valid dữ liệu đầu vào
        const result = registerSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                message: "Missing email or password",
            });
        }

        const data = result.data;

        // Kiểm tra User đã tồn tại
        const [existingUser] = await db
            .select({ id: users.id })
            .from(users)
            .where(eq(users.email, data.email));

        if (existingUser) {
            return res.status(409).json({ message: "Email already exists" });
        }

        const passwordHash = await bcrypt.hash(data.password, 10);

        // Thêm user vào db
        const [user] = await db
            .insert(users)
            .values({ email: data.email, passwordHash })
            .onConflictDoNothing()
            .returning({ id: users.id, email: users.email, role: users.role });

        // email bị trùng khi INSERT
        if (!user) {
            return res.status(409).json({
                message: "Email already exists",
            });
        }

        res.status(201).json(user);
    } catch (error) {
        next(error);
    }
});

router.post("/login", async (req, res, next) => {
    try {
        // Validate dữ liệu đầu vào
        const result = registerSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                message: "Missing email or password",
            });
        }

        const data = result.data;

        // Tìm user theo email
        const [existingUser] = await db
            .select({
                id: users.id,
                passwordHash: users.passwordHash,
                role: users.role,
            })
            .from(users)
            .where(eq(users.email, data.email));

        // Email không tồn tại
        if (!existingUser) {
            return res
                .status(401)
                .json({ message: "Email or password is incorrect" });
        }

        const isPasswordValid = await bcrypt.compare(
            data.password,
            existingUser.passwordHash,
        );

        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // Tạo access token
        const accessToken = await signAccessToken({
            id: existingUser.id,
            role: existingUser.role,
        });

        return res.status(200).json({
            accessToken,
        });
    } catch (error) {
        next(error);
    }
});

router.get("/me", requireAuth, async (req, res, next) => {
    try {
        const [user] = await db
            .select({
                id: users.id,
                email: users.email,
                role: users.role,
                createdAt: users.createdAt,
            })
            .from(users)
            .where(eq(users.id, req.user.id));

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        return res.status(200).json(user);
    } catch (error) {
        next(error);
    }
});

export default router;
