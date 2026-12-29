import { api } from "@/lib/axios";
import type {
    RegisterRes,
    RegisterReq,
    LoginReq,
    LoginRes,
    RefreshTokenReq,
    RefreshTokenRes,
} from "@/types/auth";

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

    // Làm mới Access Token khi Token cũ hết hạn
    refreshToken: async (data: RefreshTokenReq) => {
        const res = await api.post<RefreshTokenRes>("/api/auth/refresh", data);
        return res.data;
    },
};
