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

// Dữ liệu đăng ký thành công, bao gồm User và thông tin xác thực
export type RegisterData = {
    user: RegisterUser;
    access_token: string;
    refresh_token: string;
    expires_in: number;
};

// Dữ liệu gửi lên API khi đăng kí
export type RegisterReq = {
    username: string;
    email: string;
    password: string;
    password_confirmation: string;
};

// Response hoàn chỉnh từ API Register
export type RegisterRes = {
    success: boolean;
    message: string;
    data: RegisterData;
};

// Dữ liệu gửi lên API khi đăng nhập
export type LoginReq = {
    login: string;
    password: string;
};

// Response Login
export type LoginRes = {
    success: boolean;
    message: string;
    data: LoginData;
};

// Dữ liệu Login
export type LoginData = {
    user: AuthUser;
    access_token: string;
    refresh_token: string;
    expires_in: number;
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
    avatar_url: string;
};

// Dữ liệu nhận được khi Refresh Token thành công
export type RefreshTokenData = {
    access_token: string;
    refresh_token: string;
    expires_in: number;
};

// Response hoàn chỉnh từ API Refresh Token
export type RefreshTokenRes = {
    success: boolean;
    message: string;
    data: RefreshTokenData;
};

// Request từ API Refresh Token
export type RefreshTokenReq = {
    refresh_token: string;
};
