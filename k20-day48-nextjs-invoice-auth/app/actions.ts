"use server";

import { neon } from "@neondatabase/serverless";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { deleteSession, createSession } from "./lib/auth";

import z from "zod";

// / Khởi tạo kết nối
const sql = neon(process.env.DATABASE_URL!);

// Định nghĩa Schema để kiểm tra dữ liệu nhận được từ Form
const InvoicesSchema = z.object({
    customerId: z.coerce
        .number()
        .int("ID khách hàng phải là số nguyên")
        .positive("Vui lòng chọn khách hàng"),
    amount: z.coerce.number().positive("Số tiền phải lớn hơn 0"),
    status: z.enum(["pending", "paid"], {
        message: "Trạng thái phải là pending hoặc paid",
    }),
});

// Kiểu dữ liệu trả về cho InvoiceForm
export type InvoiceFormState = {
    errors?: {
        customerId?: string[];
        amount?: string[];
        status?: string[];
    };
    message?: string | null;
};

type LoginFormState = { message?: string } | undefined;

// Server Action xử lý việc tạo hóa đơn mới.
// Nhận FormData được gửi lên khi người dùng Submit Form.
export async function createInvoice(
    _prevState: InvoiceFormState,
    formData: FormData,
): Promise<InvoiceFormState> {
    const validatedFields = InvoicesSchema.safeParse({
        customerId: formData.get("customerId"),
        amount: formData.get("amount"),
        status: formData.get("status"),
    });

    // Validation thất bại
    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Thiếu hoặc sai dữ liệu. Không tạo được hóa đơn.",
        };
    }

    const { customerId, amount, status } = validatedFields.data;

    const date = new Date().toISOString().split("T")[0];

    try {
        await sql`INSERT INTO invoices (customer_id, amount, status, date) VALUES (${customerId},${amount}, ${status}, ${date})`;
    } catch (error) {
        console.error("Create invoice failed:", error);
        return { message: "Lỗi cơ sở dữ liệu: không tạo được hóa đơn." };
    }

    revalidatePath("/dashboard/invoices");
    redirect("/dashboard/invoices");
}

// Server Action xử lý việc cập nhật hóa đơn.
export async function updateInvoice(
    id: string,
    _prevState: InvoiceFormState,
    formData: FormData,
): Promise<InvoiceFormState> {
    // Kiểm tra và chuyển đổi dữ liệu nhận được từ Form

    const validatedFields = InvoicesSchema.safeParse({
        customerId: formData.get("customerId"),
        amount: formData.get("amount"),
        status: formData.get("status"),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Thiếu hoặc sai dữ liệu. Không cập nhật được hóa đơn.",
        };
    }

    // Lấy dữ liệu đã được kiểm tra thành công.
    const { customerId, amount, status } = validatedFields.data;

    try {
        // Cập nhật hóa đơn trong bảng invoices.
        await sql`UPDATE  invoices SET customer_id = ${customerId}, amount = ${amount}, status = ${status} WHERE id = ${id}`;
    } catch (error) {
        console.error("Update invoice failed:", error);
        return {
            message: "Lỗi cơ sở dữ liệu: không cập nhật được hóa đơn.",
        };
    }

    // Làm mới dữ liệu được cache tại trang danh sách hóa đơn.
    revalidatePath("/dashboard/invoices");

    // Chuyển người dùng về trang danh sách hóa đơn sau khi tạo thành công.
    redirect("/dashboard/invoices");
}

// Server Action xử lý việc xóa hóa đơn theo UUID.
export async function deleteInvoice(id: string) {
    await sql`DELETE FROM invoices WHERE id = ${id}`;

    revalidatePath("/dashboard/invoices");
}

// Login
export async function login(
    _prevState: LoginFormState,
    formData: FormData,
): Promise<LoginFormState> {
    // / Lấy dữ liệu từ Form
    const email = formData.get("email");
    const password = formData.get("password");

    // Kiểm tra kiểu dữ liệu
    if (typeof email !== "string" || typeof password !== "string") {
        return { message: "Dữ liệu không hợp lệ" };
    }

    if (!email.trim() || !password.trim()) {
        return { message: "Vui lòng nhập email và mật khẩu" };
    }

    // 4. Chuẩn hóa email
    const normalizedEmail = email.trim().toLowerCase();

    try {
        // Tìm tài khoản trong database
        const [user] = await sql`
            SELECT id, email, password
            FROM users
            WHERE email = ${normalizedEmail}
            LIMIT 1
        `;

        if (!user) {
            return { message: "Email hoặc mật khẩu không chính xác." };
        }

        // So sánh mật khẩu người dùng nhập với password hash
        const passwordsMatch = await bcrypt.compare(password, user.password);

        if (!passwordsMatch) {
            return { message: "Email hoặc mật khẩu không chính xác." };
        }

        // Tạo Session
        await createSession(user.id, user.email);
    } catch (error) {
        console.error("Login failed:", error);
        return { message: "Đã xảy ra lỗi. Vui lòng thử lại sau." };
    }

    // Điều hướng 
    redirect("/dashboard");
}

// Logout
export async function logout() {
    await deleteSession();
    redirect("/login");
}
