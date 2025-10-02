// layouts/AppDoctorLayout.jsx
import { Outlet, useLocation } from "react-router-dom";
import DoctorSidebar from "../components/Doctor/DoctorSidebar";
import DoctorHeader from "../components/Doctor/DoctorHeader";
import { useAuth } from "../context/useAuth";

export default function AppDoctorLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();

  // Map đường dẫn sang title
  const routeTitleMap = {
    "/bac-si/trang-chu": "Trang chủ",
    "/bac-si/thoi-khoa-bieu": "Thời khóa biểu",
    "/bac-si/lich-hen": "Lịch hẹn",
    "/bac-si/lich-trinh": "Lịch trình",
    "/bac-si/lich-su-kham": "Lịch sử khám",
    "/bac-si/ngay-nghi": "Ngày nghỉ",
    "/bac-si/thong-tin-ca-nhan": "Thông tin cá nhân",
    "/bac-si/chinh-sua-thong-tin": "Chỉnh sửa thông tin",
  };

  const title = routeTitleMap[location.pathname] || "Bác sĩ";

  const LogOut = () => {
    const confirmed = window.confirm("Bạn có chắc chắn muốn đăng xuất không?");
    if (!confirmed) return;

    logout();
    navigate("/dang-nhap");
  };
  return (
    <div className="min-h-screen flex bg-gray-100">
      <DoctorSidebar />
      <div className="flex-1 flex flex-col">
        <DoctorHeader title={title} user={user} logOut={LogOut} />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
