import { SignJWT, jwtVerify as joseJwtVerify } from "jose";
import "dotenv/config";

// Kiểm tra JWT_SECRET
if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured");
}

// Chuyển secret thành Uint8Array
const secretKey = new TextEncoder().encode(process.env.JWT_SECRET);

const alg = "HS256";

// Tạo access token
export async function signAccessToken(payload) {
    return await new SignJWT(payload)
        .setProtectedHeader({ alg })
        .setIssuedAt()
        .setExpirationTime("15m")
        .sign(secretKey);
}

// Xác minh access token
export async function verifyAccessToken(token) {
    const { payload } = await joseJwtVerify(token, secretKey, {
        algorithms: [alg],
    });

    return payload;
}
