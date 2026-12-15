import LoginForm from "../components/login-form";

export default function LoginPage() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
            <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
                <div className="mb-8 text-center">
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                        Đăng nhập
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Đăng nhập vào tài khoản của bạn
                    </p>
                </div>

                <LoginForm />
            </div>
        </main>
    );
}
