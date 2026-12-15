"use client";

import { useEffect } from "react";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("Dashboard Error:", error);
    }, [error]);

    return (
        <main className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-red-500">
                Đã xảy ra lỗi
            </p>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Không thể tải dữ liệu
            </h1>

            <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
                Đã có sự cố xảy ra khi xử lý yêu cầu của bạn. Vui lòng thử lại
                sau.
            </p>

            <button
                type="button"
                onClick={() => reset()}
                className="mt-7 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
            >
                Thử lại
            </button>
        </main>
    );
}
