import { useNavigate } from "react-router-dom";

export default function AdminHeader() {
    const navigate = useNavigate();

    const handleLogout = () => {
        // Xoá token nếu có
        localStorage.removeItem("token");

        // Điều hướng về trang chủ hoặc đăng nhập
        navigate("/");
    };

    return (
        <div className="bg-light border-bottom px-4 py-2 d-flex justify-content-between align-items-center">
            <h5 className="m-0">Trang quản trị</h5>
            <div>
                <span className="me-3">👤 Admin</span>
                <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
                    Đăng xuất
                </button>
            </div>
        </div>
    );
}
