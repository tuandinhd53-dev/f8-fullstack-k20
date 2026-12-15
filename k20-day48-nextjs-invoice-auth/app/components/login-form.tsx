"use client";

import { useActionState } from "react";
import { login } from "@/app/actions";

export default function LoginForm() {
    const [state, formAction, isPending] = useActionState(login, undefined);

    return (
        <form action={formAction} className="space-y-5">
            <div>
                <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-gray-700"
                >
                    Email
                </label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    defaultValue="user@nextmail.com"
                    autoComplete="email"
                    
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-gray-900"
                />
            </div>

            <div>
                <label
                    htmlFor="password"
                    className="mb-2 block text-sm font-medium text-gray-700"
                >
                    Mật khẩu
                </label>
                <input
                    id="password"
                    name="password"
                    type="text"
                    autoComplete="current-password"
                   
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-gray-900"
                />
            </div>

            <div aria-live="polite" className="text-sm text-red-600">
                {state?.message}
            </div>

            <button
                type="submit"
                disabled={isPending}
                className="w-full rounded-lg bg-gray-900 px-4 py-3 text-sm font-semibold text-white hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {isPending ? "Đang đăng nhập..." : "Đăng nhập"}
            </button>

            <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm">
                <p className="mb-2 font-semibold text-gray-800">
                    Tài khoản demo
                </p>
                <p>Email: user@nextmail.com</p>
                <p>Password: 123456</p>
            </div>
        </form>
    );
}
