import { verifyAccessToken } from "../utils/jwt.js";

// Xác thực JWT
export async function requireAuth(req, res, next) {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Unauthorized",
            });
        }

        // Tách JWT khỏi chuỗi Bearer
        const token = authHeader.slice(7);

        const payload = await verifyAccessToken(token);

        // Lưu thông tin user vào request
        req.user = {
            id: payload.id,
            role: payload.role,
        };

        next();
    } catch (error) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}

// Phân quyền theo role
export function requireRoles(...role) {
    return (req, res, next) => {
        if (!role.includes(req.user.role)) {
            return res.status(403).json({
                message: "Forbidden: insufficient permissions",
            });
        }

        next();
    };
}
