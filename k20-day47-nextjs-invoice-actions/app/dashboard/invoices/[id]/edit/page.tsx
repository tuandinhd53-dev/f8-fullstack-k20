import { notFound } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { updateInvoice } from "@/app/actions";
import { fetchInvoiceById, fetchCustomers } from "@/app/data";
import InvoiceForm from "@/app/components/invoice-form";

type EditInvoicePageProps = {
    params: Promise<{ id: string }>;
};

async function EditInvoiceForm({ id }: { id: string }) {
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
            action={updateInvoice.bind(null, id)}
            submitLabel="Cập nhật hóa đơn"
        />
    );
}

export default async function EditInvoicePage({
    params,
}: EditInvoicePageProps) {
    const { id } = await params;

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
                <EditInvoiceForm id={id} />
            </Suspense>
        </main>
    );
}
