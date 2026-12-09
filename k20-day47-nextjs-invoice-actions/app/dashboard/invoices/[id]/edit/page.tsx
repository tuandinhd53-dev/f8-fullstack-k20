import { notFound } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { updateInvoice } from "@/app/actions";
import { fetchInvoiceById, fetchCustomers } from "@/app/data";
import InvoiceForm from "@/app/components/invoice-form";

// Khai báo kiểu dữ liệu Props cho trang chỉnh sửa hóa đơn.
// Trong Next.js 16, params là một Promise nên cần await để lấy id.
type EditInvoicePageProps = {
    params: Promise<{ id: string }>;
};

// hóa đơn và danh sách khách hàng để hiển thị vào Form.
async function EditInvoiceForm({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    // Lấy id hóa đơn từ URL.
    // Ví dụ: /dashboard/invoices/abc-123/edit

    const { id } = await params;
    // Gọi hai hàm truy vấn cùng lúc thay vì chờ từng hàm chạy lần lượt.
    // Promise.all trả về kết quả khi cả hai Promise hoàn thành.
    const [invoice, customers] = await Promise.all([
        fetchInvoiceById(id),
        fetchCustomers(),
    ]);

    if (!invoice) {
        notFound();
    }

    return (
        <InvoiceForm
            customers={customers}
            invoice={invoice}
            // Gắn id vào Server Action updateInvoice.
            // Khi Form được gửi, action chỉ cần nhận thêm formData
            action={updateInvoice.bind(null, id)}
            submitLabel="Cập nhật hóa đơn"
        />
    );
}

// Page Component :thành phần trang chỉnh sửa hóa đơn.
export default async function EditInvoicePage({
    params,
}: EditInvoicePageProps) {
    return (
        <main className="mx-auto max-w-2xl space-y-6">
            <div>
                <Link
                    href="/dashboard/invoices"
                    className="text-sm text-blue-600 hover:underline"
                >
                    ← Quay lại danh sách hóa đơn
                </Link>

                <h1 className="mt-4 text-2xl font-bold text-slate-900">
                    Chỉnh sửa hóa đơn
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Cập nhật thông tin hóa đơn.
                </p>
            </div>

            <Suspense fallback={<p>Đang tải dữ liệu hóa đơn...</p>}>
                <EditInvoiceForm params={params} />
            </Suspense>
        </main>
    );
}
