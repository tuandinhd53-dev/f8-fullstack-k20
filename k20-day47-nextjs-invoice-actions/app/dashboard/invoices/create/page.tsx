import { fetchCustomers } from "@/app/data";
import { createInvoice } from "@/app/actions";
import InvoiceForm from "@/app/components/invoice-form";
import { Suspense } from "react";

// Component async chịu trách nhiệm lấy dữ liệu khách hàng.
async function CreateInvoiceForm() {
    const customers = await fetchCustomers();

    return (
        <InvoiceForm
            customers={customers}
            invoice={null}
            action={createInvoice}
            submitLabel="Tạo hóa đơn"
        />
    );
}

// Page không trực tiếp await database.
export default function CreateInvoicePage() {
    return (
        <main className="mx-auto max-w-2xl space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-gray-900">
                    Tạo hóa đơn mới
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    Điền thông tin để tạo hóa đơn.
                </p>
            </div>

            {/* Chờ dữ liệu khách hàng tải xong */}
            <Suspense fallback={<p>Đang tải danh sách khách hàng...</p>}>
                <CreateInvoiceForm />
            </Suspense>
        </main>
    );
}
