
import Link from "next/link";

export default function NotFound() {
    return (
        <main className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-slate-100">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="36"
                    height="36"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-slate-500"
                >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6" />
                    <path d="m9 13 6 6" />
                    <path d="m15 13-6 6" />
                </svg>
            </div>

            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-slate-400">
                Error 404
            </p>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Không tìm thấy hóa đơn
            </h1>

            <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
                Hóa đơn bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.
                Vui lòng kiểm tra lại hoặc quay về danh sách hóa đơn.
            </p>

            <Link
                href="/dashboard/invoices"
                className="mt-7 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
            >
                <span aria-hidden="true">←</span>
                Về danh sách hóa đơn
            </Link>
        </main>
    );
}
