"use client";

import type { Customer, InvoicesFrom } from "../data";
import type { InvoiceFormState } from "../actions";
import { useActionState } from "react";

// Khai báo kiểu dữ liệu cho các Props mà component InvoiceForm nhận từ bên ngoài.
type InvoiceFormProps = {
    customers: Customer[];
    invoice: InvoicesFrom | null;
    submitLabel: string;
    action: (
        prevState: InvoiceFormState,
        formData: FormData,
    ) => Promise<InvoiceFormState>;
};

const initialState: InvoiceFormState = {
    errors: {},
    message: null,
};

// Khai báo component InvoiceForm và nhận các Props thông qua Destructuring.
export default function InvoiceForm({
    customers,
    invoice,
    action,
    submitLabel,
}: InvoiceFormProps) {
    const [state, formAction, pending] = useActionState(action, initialState);

    // Lấy dữ liệu hóa đơn cũ nếu đang Edit.
    // Nếu đang Create thì sử dụng giá trị mặc định.
    const defaultCustomerId = invoice?.customerId ?? "";
    const defaultAmount = invoice?.amount ?? "";
    const defaultStatus = invoice?.status ?? "pending";

    return (
        <form action={formAction} noValidate className="space-y-6">
            {/* Customer */}
            <div className="space-y-2">
                <label
                    htmlFor="customerId"
                    className="block text-sm font-medium text-gray-700"
                >
                    Khách hàng
                </label>

                <select
                    id="customerId"
                    name="customerId"
                    defaultValue={defaultCustomerId}
                    aria-describedby="customerId-error"
                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                    <option value="" disabled>
                        Chọn khách hàng
                    </option>

                    {customers.map((customer) => (
                        <option key={customer.id} value={customer.id}>
                            {customer.name}
                        </option>
                    ))}
                </select>

                <div id="customerId-error" aria-live="polite">
                    {state.errors?.customerId?.map((error) => (
                        <p key={error} className="text-sm text-red-600">
                            {error}
                        </p>
                    ))}
                </div>
            </div>

            {/* Amount */}
            <div className="space-y-2">
                <label
                    htmlFor="amount"
                    className="block text-sm font-medium text-gray-700"
                >
                    Số tiền (VND)
                </label>

                <input
                    id="amount"
                    name="amount"
                    type="number"
                    min="1"
                    step="1"
                    defaultValue={defaultAmount}
                    aria-describedby="amount-error"
                    placeholder="Nhập số tiền"
                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                <div id="amount-error" aria-live="polite">
                    {state.errors?.amount?.map((error) => (
                        <p key={error} className="text-sm text-red-600">
                            {error}
                        </p>
                    ))}
                </div>
            </div>

            {/* Status */}
            <fieldset className="space-y-2" aria-describedby="status-error">
                <legend className="text-sm font-medium">Trạng thái</legend>

                <div className="flex gap-6">
                    <div className="flex items-center gap-2">
                        <input
                            id="status-pending"
                            type="radio"
                            name="status"
                            value="pending"
                            defaultChecked={defaultStatus === "pending"}
                        />
                        <label htmlFor="status-pending">Pending</label>
                    </div>

                    <div className="flex items-center gap-2">
                        <input
                            id="status-paid"
                            type="radio"
                            name="status"
                            value="paid"
                            defaultChecked={defaultStatus === "paid"}
                        />
                        <label htmlFor="status-paid">Paid</label>
                    </div>
                </div>
            </fieldset>

            <div id="status-error" aria-live="polite">
                {state.errors?.status?.map((error, index) => (
                    <p
                        key={`${error}-${index}`}
                        className="text-sm text-red-600"
                    >
                        {error}
                    </p>
                ))}
            </div>

            {/* Thông báo lỗi chung */}
            {state.message && (
                <p aria-live="polite" className="text-sm text-red-600">
                    {state.message}
                </p>
            )}

            {/* Submit */}
            <button
                type="submit"
                disabled={pending}
                className="w-full rounded-md bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
                {pending ? "Đang lưu..." : submitLabel}
            </button>
        </form>
    );
}
