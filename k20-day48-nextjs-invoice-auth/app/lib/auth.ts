import "server-only";

import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

//  Lấy SESSION_SECRET từ biến môi trường
const secretKey = process.env.SESSION_SECRET;

// Chuyển secret thành Uint8Array để jose sử dụng
const encodedKey = new TextEncoder().encode(secretKey);

//  Định nghĩa cấu trúc dữ liệu session
type SessionPayload = {
    userId: string;
    email: string;
};

// Tạo JWT
export async function encrypt(payload: SessionPayload) {
    return new SignJWT({
        userId: payload.userId,
        email: payload.email,
    })
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("7d")
        .sign(encodedKey);
}

// Xác minh JWT
export async function decrypt(
    session: string | undefined = "",
): Promise<SessionPayload | null> {
    if (!session) return null;
    try {
        const { payload } = await jwtVerify(session, encodedKey, {
            algorithms: ["HS256"],
        });

        if (
            typeof payload.userId !== "string" ||
            typeof payload.email !== "string"
        ) {
            return null;
        }

        return payload as { userId: string; email: string };
    } catch (error) {
        console.error("Failed to verify session:", error);
        return null;
    }
}

//  Tạo session và lưu vào cookie
export async function createSession(userId: string, email: string) {
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    const session = await encrypt({ userId, email });
    const cookiesStore = await cookies();
    cookiesStore.set("session", session, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        expires: expiresAt,
        sameSite: "lax",
        path: "/",
    });
}

// 6. Lấy và xác minh session
export async function verifySession(): Promise<SessionPayload | null> {
    const cookieStore = await cookies();

    const session = cookieStore.get("session")?.value;

    return await decrypt(session);
}

// Xóa session
export async function deleteSession() {
    const cookiesStore = await cookies();
    cookiesStore.delete("session");
}
