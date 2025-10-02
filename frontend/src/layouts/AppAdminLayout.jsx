import { useState, useMemo, useContext } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import AdminHeader from "../components/Admin/AdminHeader";
import AdminSidebar from "../components/Admin/AdminSidebar";
import { useAuth } from "../context/useAuth";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const pathToTitle = useMemo(
    () => ({
      "/admin": "Tổng quan",
      "/admin/trang-chu": "Tổng quan",

      "/admin/benh-nhan": "Quản lý bệnh nhân",
      "/admin/benh-nhan/:patientId/lich-su-kham": "Quản lý bệnh nhân",
      "/admin/lich-hen/:id/lich-su-kham": "Quản lý bệnh nhân",

      "/admin/bac-si": "Quản lý bác sĩ",
      "/admin/bac-si/tao-bac-si": "Quản lý bác sĩ",
      "/admin/sua-bac-si/:id": "Quản lý bác sĩ",
      "/admin/bac-si/ngay-nghi-phep": "Quản lý bác sĩ",

      "/admin/lich-kham/khung-gio": "Quản lý lịch khám",
      "/admin/lich-kham/cho-xac-nhan": "Quản lý lịch khám",

      "/admin/dich-vu": "Quản lý dịch vụ",
      "/admin/dich-vu/tao-dich-vu": "Quản lý dịch vụ",
      "/admin/dich-vu/sua-dich-vu/:id": "Quản lý dịch vụ",
      "/admin/dich-vu/:id": "Quản lý dịch vụ",
      "/admin/dich-vu/bac-si": "Quản lý dịch vụ",

      "/admin/chuyen-khoa": "Quản lý chuyên khoa",
      "/admin/chuyen-khoa/tao-chuyen-khoa": "Quản lý chuyên khoa",
      "/admin/chuyen-khoa/sua-chuyen-khoa/:id": "Quản lý chuyên khoa",

      "/admin/quan-ly-admin": "Quản lý admin",
      "/admin/quan-ly-admin/them-admin": "Quản lý admin",
      "/admin/quan-ly-admin/sua-admin/:id": "Quản lý admin",
    }),
    []
  );

  const Logout = () => {
    const confirmed = window.confirm("Bạn có chắc chắn muốn đăng xuất không?");
    if (!confirmed) return;

    logout();
    navigate("/dang-nhap");
  };
  
  const title = pathToTitle[location.pathname] || "Trang quản trị";
  if (!user) {
    return <div className="flex-1 flex items-center justify-center">Đang tải thông tin người dùng...</div>;
  }
  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} user={user} onLogout={Logout} />
      <div className="flex-1 flex flex-col px-0.3">
        <AdminHeader title={title} user={user} logOut={Logout} />
        <main className="flex-1 p-6 overflow-y-auto bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
