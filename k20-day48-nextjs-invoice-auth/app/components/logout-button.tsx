import { logout } from "@/app/actions";

export default function LogoutButton() {
    return (
        <form action={logout}>
            <button
                type="submit"
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
            >
                Đăng xuất
            </button>
        </form>
    );
}
