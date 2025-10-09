import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="bg-dark text-white p-3" style={{ width: "250px" }}>
      <h4 className="mb-4">Admin Panel</h4>
      <ul className="nav flex-column">
        <li className="nav-item">
          <Link to="/admin/list" className="nav-link text-white">
            📋 Danh sách
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/admin/add" className="nav-link text-white">
            ➕ Thêm mới
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/admin/edit/1" className="nav-link text-white">
            ✏️ Chỉnh sửa
          </Link>
        </li>
        <li className="nav-item mt-4">
          <Link to="/" className="nav-link text-secondary">
            ⬅️ Về trang chính
          </Link>
        </li>
      </ul>
    </div>
  );
}
