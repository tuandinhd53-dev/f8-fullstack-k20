"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type NavLinkProps = {
    href: string;
    children: ReactNode;
};

// Component xử lý logic xác định đường dẫn hiện tại.
function NavLinkContent({ href, children }: NavLinkProps) {
    const pathName = usePathname();

    // Kiểm tra link hiện tại có trùng với URL đang truy cập không.
    const isActive =
        href === "/dashboard" ? pathName === href : pathName.startsWith(href);

    return (
        <Link
            href={href}
            className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
        >
            {children}
        </Link>
    );
}

// Component bên ngoài cung cấp Suspense cho NavLinkContent.
export default function NavLink({ href, children }: NavLinkProps) {
    return (
        <Suspense
            fallback={
                <span className="rounded-lg px-4 py-3 text-sm text-slate-600">
                    {children}
                </span>
            }
        >
            <NavLinkContent href={href}>{children}</NavLinkContent>
        </Suspense>
    );
}
