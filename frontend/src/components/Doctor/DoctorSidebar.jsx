import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  HomeIcon,
  UserIcon,
  ClipboardDocumentListIcon,
  Cog6ToothIcon,
  CalendarIcon,
  ArrowRightStartOnRectangleIcon,
  Bars3Icon,
} from "@heroicons/react/24/outline";
import { useAuth } from "../../context/useAuth";
import { ClipboardListIcon } from "lucide-react";
import { BASE_URL } from "../../constants/constant";
import { getDoctorById2 } from "../../services/api/doctor.api";

export default function DoctorSidebar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [doctorInfo, setDoctorInfo] = useState(null);

  // Responsive tự động
  useEffect(() => {
    const handleResize = () => setCollapsed(window.innerWidth < 992);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Lấy thông tin bác sĩ
  useEffect(() => {
    if (!user || user.role !== "doctor") return;

    const fetchDoctor = async () => {
      try {
        const { data } = await getDoctorById2(user.roleId);
        setDoctorInfo(data);
      } catch (err) {
        console.error("Failed to fetch doctor info:", err);
        setDoctorInfo(null);
      }
    };

    fetchDoctor();
  }, [user]);

  const menuItems = [
    { path: "/bac-si/trang-chu", label: "Trang chủ", icon: <HomeIcon className="h-5 w-5" /> },
    { path: "/bac-si/thoi-khoa-bieu", label: "Thời khóa biểu", icon: <ClipboardListIcon className="h-5 w-5" /> },
    { path: "/bac-si/lich-hen", label: "Lịch hẹn", icon: <ClipboardDocumentListIcon className="h-5 w-5" /> },
    { path: "/bac-si/lich-trinh", label: "Quản lý lịch trình", icon: <CalendarIcon className="h-5 w-5" /> },
    { path: "/bac-si/lich-su-kham", label: "Lịch sử khám", icon: <CalendarIcon className="h-5 w-5" /> },
    { path: "/bac-si/ngay-nghi", label: "Quản lý ngày nghỉ", icon: <Cog6ToothIcon className="h-5 w-5" /> },
    { path: "/bac-si/thong-tin-ca-nhan", label: "Thông tin cá nhân", icon: <UserIcon className="h-5 w-5" /> },
  ];

  const handleLogout = () => {
    if (window.confirm("Bạn có chắc chắn muốn đăng xuất không?")) {
      logout();
      navigate("/dang-nhap");
    }
  };

  const displayName = doctorInfo?.fullName || user?.name || "Bác sĩ";
  const displayAvatar = doctorInfo?.avatarUrl || user?.avatarUrl || "/default-avatar.png";
  const displayRole = doctorInfo?.role || user?.role || "doctor";

  return (
    <aside className={`${collapsed ? "w-16" : "w-64"} bg-white shadow-md flex flex-col transition-all duration-300`}>
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-3">
          {!collapsed && (
            <>
              <img
                src={`${BASE_URL}${displayAvatar}`}
                alt={displayName}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex flex-col">
                <span className="font-medium text-gray-800">{displayName}</span>
                <span className="text-xs text-gray-500 capitalize">Bác sĩ</span>
              </div>
            </>
          )}
        </div>
        <button onClick={() => setCollapsed(!collapsed)} className="p-1 rounded hover:bg-gray-200">
          {collapsed ? (
            <Bars3Icon className="h-6 w-6 text-gray-600" />
          ) : (
            <span className="text-2xl font-bold text-gray-600">&times;</span> // ×
          )}
        </button>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-2 space-y-2 overflow-y-auto">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded transition-colors duration-200 ${
                isActive ? "bg-blue-200 text-blue-800 font-semibold" : "hover:bg-blue-100 hover:text-blue-800"
              }`
            }
          >
            {item.icon}
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t mt-auto">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600"
        >
          <ArrowRightStartOnRectangleIcon className="h-5 w-5" />
          {!collapsed && "Đăng xuất"}
        </button>
      </div>
    </aside>
  );
}
