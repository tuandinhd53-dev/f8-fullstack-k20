import { NextRequest, NextResponse } from "next/server";
import { decrypt } from "@/app/lib/auth";

const protectedRoutes = ["/dashboard"];
const publicRoutes = ["/login"];

export async function proxy(req: NextRequest) {
    const path = req.nextUrl.pathname;

    // Kiểm tra route cần đăng nhập
    const isProtectedRoute = protectedRoutes.some(
        (route) => path === route || path.startsWith(`${route}/`),
    );

    // Kiểm tra route công khai
    const isPublicRoute = publicRoutes.includes(path);

    // Đọc và xác minh session
    const cookie = req.cookies.get("session")?.value;
    const session = await decrypt(cookie);

    // Chưa đăng nhập nhưng truy cập route cần bảo vệ
    if (isProtectedRoute && !session?.userId) {
        return NextResponse.redirect(new URL("/login", req.url));
    }

    // Đã đăng nhập nhưng truy cập trang Login
    if (isPublicRoute && session?.userId) {
        return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    // Cho phép request tiếp tục
    return NextResponse.next();
}

export const config = {
    matcher: ["/dashboard/:path*", "/login"],
};
