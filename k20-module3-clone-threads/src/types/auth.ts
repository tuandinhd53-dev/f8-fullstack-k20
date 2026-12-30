import type { ApiRes } from "./api";

// Bộ token được trả về sau khi xác thực thành công
export type AuthTokens = {
    access_token: string;
    refresh_token: string;
    expires_in: number;
};

// Thông tin User trả về khi đăng ký thành công
export type RegisterUser = {
    readonly id: number;
    name: string;
    username: string;
    email: string;
    verified: boolean;
    updated_at: string;
    created_at: string;
    avatar_url: string | null;
};

// User trả về từ API Login
export type AuthUser = {
    readonly id: number;
    name: string;
    username: string;
    email: string;
    bio: string | null;
    email_verified_at: string | null;
    is_private: boolean;
    verified: boolean;
    created_at: string;
    updated_at: string;
    avatar_url: string | null;
};

// Dữ liệu gửi lên API khi đăng kí
export type RegisterReq = {
    username: string;
    email: string;
    password: string;
    password_confirmation: string;
};

// Dữ liệu gửi lên API khi đăng nhập
export type LoginReq = {
    login: string;
    password: string;
};

// Dữ liệu đăng ký thành công, bao gồm User và thông tin xác thực
export type RegisterData = AuthTokens & {
    user: RegisterUser;
};

// Dữ liệu Login
export type LoginData = AuthTokens & {
    user: AuthUser;
};

// Dữ liệu nhận được khi Refresh Token thành công
export type RefreshTokenData = AuthTokens;

// Response API Register
export type RegisterRes = ApiRes<RegisterData>;

// Response API Login
export type LoginRes = ApiRes<LoginData>;

// Response API Refresh Token
export type RefreshTokenRes = ApiRes<RefreshTokenData>;

// Request từ API Refresh Token
export type RefreshTokenReq = {
    refresh_token: string;
};
