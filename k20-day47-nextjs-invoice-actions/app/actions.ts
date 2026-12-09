"use server";

import { neon } from "@neondatabase/serverless";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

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

// Server Action xử lý việc tạo hóa đơn mới.
// Nhận FormData được gửi lên khi người dùng Submit Form.
export async function createInvoice(formData: FormData) {
    const validatedFields = InvoicesSchema.safeParse({
        customerId: formData.get("customerId"),
        amount: formData.get("amount"),
        status: formData.get("status"),
    });

    if (!validatedFields.success) {
        throw new Error("Dữ liệu hóa đơn không hợp lệ");
    }

    const { customerId, amount, status } = validatedFields.data;

    const date = new Date().toISOString().split("T")[0];

    await sql`INSERT INTO invoices (customer_id, amount, status, date) VALUES (${customerId},${amount}, ${status}, ${date})`;

    revalidatePath("/dashboard/invoices");
    redirect("/dashboard/invoices");
}

// Server Action xử lý việc cập nhật hóa đơn.
export async function updateInvoice(id: string, formData: FormData) {
    // Kiểm tra và chuyển đổi dữ liệu nhận được từ Form

    const validatedFields = InvoicesSchema.safeParse({
        customerId: formData.get("customerId"),
        amount: formData.get("amount"),
        status: formData.get("status"),
    });

    if (!validatedFields.success) {
        throw new Error("Dữ liệu hóa đơn không hợp lệ");
    }

    // Lấy dữ liệu đã được kiểm tra thành công.
    const { customerId, amount, status } = validatedFields.data;

    // Thêm hóa đơn mới vào bảng invoices.
    await sql`UPDATE  invoices SET customer_id = ${customerId}, amount = ${amount}, status = ${status} WHERE id = ${id}`;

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
