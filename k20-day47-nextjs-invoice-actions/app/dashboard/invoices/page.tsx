import { Suspense } from "react";
import Search from "@/app/components/search";
import InvoicesTable from "@/app/components/invoices-table";
import Link from "next/link";

type InvoicesPageProps = {
    searchParams: Promise<{
        search?: string;
        page?: string;
    }>;
};

export default function Page({ searchParams }: InvoicesPageProps) {
    return (
        <div className="w-full space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">
                        Hóa đơn
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Quản lý danh sách hóa đơn của khách hàng.
                    </p>
                </div>

                {/* Nút chuyển đến trang tạo hóa đơn */}
                <Link
                    href="/dashboard/invoices/create"
                    className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                >
                    + Tạo hóa đơn
                </Link>
            </div>

            {/* Thanh tìm kiếm */}
            <Suspense fallback={<p>Đang tải tìm kiếm...</p>}>
                <Search />
            </Suspense>

            {/* Bảng hóa đơn */}
            <Suspense fallback={<p>Đang tải hóa đơn...</p>}>
                <InvoicesTable searchParams={searchParams} />
            </Suspense>
        </div>
    );
}
