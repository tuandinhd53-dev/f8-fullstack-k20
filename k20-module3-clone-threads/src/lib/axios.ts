import type { RefreshTokenRes } from "@/types/auth";
import axios from "axios";
import type { InternalAxiosRequestConfig } from "axios";

// Bổ sung thuộc tính _retry để đánh dấu request đã được retry hay chưa.
// Dùng intersection type (&) để kết hợp type Axios có sẵn với thuộc tính riêng.
type RetryConfig = InternalAxiosRequestConfig & {
    _retry?: boolean;
};

const BASE_URL =
    import.meta.env.VITE_API_BASE_URL || "https://threads.f8team.dev";

// Xóa token khi phiên đăng nhập không còn hợp lệ.
const clearTokens = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
};

// Chuyển người dùng về trang Login.
const redirectToLogin = () => {
    if (window.location.pathname !== "/login") {
        window.location.href = "/login";
    }
};

// Lưu Promise của lần refresh đang chạy.
// Khi nhiều request cùng nhận 401, chúng sẽ dùng chung Promise này
let refreshPromise: Promise<string> | null = null;

// Tạo Axios Instance dùng chung cho toàn bộ ứng dụng
export const api = axios.create({
    baseURL: BASE_URL,

    // Giới hạn thời gian chờ phản hồi từ server là 10 giây
    timeout: 10000,

    // Thiết lập header mặc định cho các request gửi dữ liệu JSON
    headers: {
        "Content-Type": "application/json",
    },
});

// Đăng ký Request Interceptor
// Interceptor chạy trước khi Axios gửi request đến server
api.interceptors.request.use(
    (config) => {
        // Lấy Access Token đã lưu trong localStorage
        // Nếu chưa đăng nhập hoặc chưa có token thì trả về null
        const accessToken = localStorage.getItem("access_token");

        // Nếu có Access Token thì thêm vào header Authorization
        // Server dùng token này để xác thực người dùng
        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }

        // Trả config sau xử lý để Axios tiếp tục gửi request
        return config;
    },
    // chuyển lỗi sang trạng thái rejected để nơi gọi request xử lý
    (error) => Promise.reject(error),
);

// Response Interceptor: xử lý response và lỗi API
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        // Lấy cấu hình của request ban đầu bị lỗi
        const originalRequest = error.config as RetryConfig | undefined;

        // Chỉ xử lý lỗi 401 có request gốc
        if (error.response?.status !== 401 || !originalRequest) {
            return Promise.reject(error);
        }

        // Không refresh khi login hoặc refresh token thất bại
        if (
            originalRequest.url?.includes("/api/auth/login") ||
            originalRequest.url?.includes("/api/auth/refresh")
        ) {
            return Promise.reject(error);
        }

        // Request đã retry mà vẫn 401 thì dừng
        if (originalRequest._retry) {
            return Promise.reject(error);
        }

        originalRequest._retry = true;

        // Lấy Access Token được sử dụng tại thời điểm request gửi đi
        const oldAccessToken =
            originalRequest.headers.Authorization?.toString().replace(
                "Bearer ",
                "",
            );

        // Đọc Access Token hiện tại trong localStorage.
        // Token này có thể đã được request khác refresh thành công trước đó.
        const currentAccessToken = localStorage.getItem("access_token");

        // REQUEST ĐẾN TRỄ
        // Nếu request dùng token cũ nhưng localStorage đã có token mới,
        // không cần gọi Refresh API thêm lần nữa.
        // Chỉ cập nhật Authorization rồi retry request ban đầu.
        if (
            oldAccessToken &&
            currentAccessToken &&
            oldAccessToken !== currentAccessToken
        ) {
            originalRequest.headers.Authorization = `Bearer ${currentAccessToken}`;

            return api(originalRequest);
        }

        // Lấy Refresh Token để đổi Access Token mới.
        const refreshToken = localStorage.getItem("refresh_token");

        // Không có Refresh Token thì chuyển về trang Login
        if (!refreshToken) {
            clearTokens();
            redirectToLogin();

            return Promise.reject(error);
        }
        try {
            // Các request 401 đồng thời sẽ dùng chung Promise refresh
            // Dùng Axios gốc để tránh refresh request bị interceptor bắt lại
            if (!refreshPromise) {
                refreshPromise = axios
                    .post<RefreshTokenRes>(
                        `${BASE_URL}/api/auth/refresh`,
                        {
                            refresh_token: refreshToken,
                        },
                        {
                            timeout: 10000,
                        },
                    )
                    .then((res) => {
                        // API trả về envelope:
                        // { success, message, data: { access_token, refresh_token, expires_in } }
                        const { access_token, refresh_token } = res.data.data;

                        // Lưu cặp token mới do server trả về
                        localStorage.setItem("access_token", access_token);
                        localStorage.setItem("refresh_token", refresh_token);

                        // Trả Access Token mới cho các request đang chờ Promise
                        return access_token;
                    })
                    .finally(() => {
                        refreshPromise = null;
                    });
            }

            // Nếu refresh đã được request khác khởi tạo,
            // request hiện tại sẽ chờ chung Promise đó.
            const newAccessToken = await refreshPromise;

            // Gắn Access Token mới vào request bị lỗi
            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

            // Gửi lại request ban đầu
            return api(originalRequest);
        } catch (refreshError) {
            // Chỉ xóa token và chuyển Login khi server xác nhận
            // Refresh Token không còn hợp lệ qua HTTP 401 hoặc 403.
            //
            // Timeout, mất mạng hoặc server 500 không đồng nghĩa
            // Refresh Token hết hạn nên giữ token để có thể thử lại sau.
            const refreshStatus = axios.isAxiosError(refreshError)
                ? refreshError.response?.status
                : undefined;

            if (refreshStatus === 401 || refreshStatus === 403) {
                clearTokens();
                redirectToLogin();
            }

            return Promise.reject(refreshError);
        }
    },
);
