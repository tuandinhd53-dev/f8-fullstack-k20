import type { Customer, InvoicesFrom } from "../data";

// Khai báo kiểu dữ liệu cho các Props mà component InvoiceForm nhận từ bên ngoài.
type InvoiceFormProps = {
    customers: Customer[];
    invoice: InvoicesFrom | null;
    submitLabel: string;
    action: (formData: FormData) => Promise<void> | void;
};


// Khai báo component InvoiceForm và nhận các Props thông qua Destructuring.
export default function InvoiceForm({
    customers,
    invoice,
    action,
    submitLabel,
}: InvoiceFormProps) {
    // Lấy dữ liệu hóa đơn cũ nếu đang Edit.
    // Nếu đang Create thì sử dụng giá trị mặc định.
    const defaultCustomerId = invoice?.customerId ?? "";
    const defaultAmount = invoice?.amount ?? "";
    const defaultStatus = invoice?.status ?? "pending";

    return (
        <form action={action} className="space-y-6">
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
                    required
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
                    placeholder="Nhập số tiền"
                    required
                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
            </div>

            {/* Status */}
            <div className="space-y-2">
                <label
                    htmlFor="status"
                    className="block text-sm font-medium text-gray-700"
                >
                    Trạng thái
                </label>

                <select
                    id="status"
                    name="status"
                    defaultValue={defaultStatus}
                    required
                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                </select>
            </div>

            {/* Submit */}
            <button
                type="submit"
                className="w-full rounded-md bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
                {submitLabel}
            </button>
        </form>
    );
}
