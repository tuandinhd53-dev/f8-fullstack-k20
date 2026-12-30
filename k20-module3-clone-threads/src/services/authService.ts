import { api } from "@/lib/axios";
import type {
    RegisterRes,
    RegisterReq,
    LoginReq,
    LoginRes,
    AuthUser,
} from "@/types/auth";
import type { ApiRes } from "@/types/api";
export const authService = {
    // Đăng ký tài khoản mới
    register: async (data: RegisterReq) => {
        const res = await api.post<RegisterRes>("/api/auth/register", data);

        return res.data;
    },

    // Đăng nhập

    login: async (credentials: LoginReq) => {
        const res = await api.post<LoginRes>("/api/auth/login", credentials);
        return res.data;
    },

    // Lấy thông tin User hiện tại
    getMe: async () => {
        const res = await api.get<ApiRes<AuthUser>>("/api/auth/user");

        return res.data;
    },
};
