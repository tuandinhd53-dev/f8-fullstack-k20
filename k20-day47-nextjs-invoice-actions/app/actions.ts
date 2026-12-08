"use server";

import { neon } from "@neondatabase/serverless";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import z from "zod";

const sql = neon(process.env.DATABASE_URL!);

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

export async function updateInvoice(id: string, formData: FormData) {
    const validatedFields = InvoicesSchema.safeParse({
        customerId: formData.get("customerId"),
        amount: formData.get("amount"),
        status: formData.get("status"),
    });

    if (!validatedFields.success) {
        throw new Error("Dữ liệu hóa đơn không hợp lệ");
    }

    const { customerId, amount, status } = validatedFields.data;

    await sql`UPDATE  invoices SET customer_id = ${customerId}, amount = ${amount}, status = ${status} WHERE id = ${id}`;

    revalidatePath("/dashboard/invoices");
    redirect("/dashboard/invoices");
}

export async function deleteInvoice(id: string) {
    await sql`DELETE FROM invoices WHERE id = ${id}`;

    revalidatePath("/dashboard/invoices");
}
