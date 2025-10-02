import { useState, useEffect, useRef } from "react";
import { Home, Users, Calendar, UserCheck, Stethoscope, UserPlus, Menu, X, ChevronDown, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";

const AdminSidebar = ({ sidebarOpen, setSidebarOpen, user, onLogout }) => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const [submenuPosition, setSubmenuPosition] = useState({ top: 0, left: 0 });
  const sidebarRef = useRef(null);
  const navigate = useNavigate();

  // ✅ Tự động responsive
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 992) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };

    handleResize(); // chạy lần đầu
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [setSidebarOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (sidebarRef.current && !sidebarRef.current.contains(e.target) && !e.target.closest(".floating-submenu")) {
        setOpenSubmenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleSubmenu = (menuId, event) => {
    if (!sidebarOpen) {
      const rect = event.currentTarget.getBoundingClientRect();
      setSubmenuPosition({ top: rect.top, left: rect.right + 5 });
    }
    setOpenSubmenu((prev) => (prev === menuId ? null : menuId));
  };

  const handleLogout = () => {
    const confirmed = window.confirm("Bạn có chắc chắn muốn đăng xuất không?");
    if (!confirmed) return;

    logout();
    navigate("/dang-nhap");
  };
  const menuItems = [
    { id: "dashboard", label: "Trang chủ", icon: Home, path: "/admin" },
    { id: "patients", label: "Quản lý bệnh nhân", icon: Users, path: "/admin/benh-nhan" },
    {
      id: "doctors",
      label: "Quản lý bác sĩ",
      icon: UserCheck,
      submenu: [
        { id: "all-doctors", label: "Danh sách bác sĩ", path: "/admin/bac-si" },
        { id: "doctor-schedules", label: "Lịch làm việc", path: "/admin/bac-si/lich-lam-viec" },
        { id: "doctor-dayoffs", label: "Ngày nghỉ phép", path: "/admin/bac-si/ngay-nghi-phep" },
      ],
    },
    { id: "specialties", label: "Quản lý chuyên khoa", icon: Stethoscope, path: "/admin/chuyen-khoa" },
    {
      id: "services",
      label: "Quản lý dịch vụ",
      icon: Stethoscope,
      submenu: [
        { id: "all-services", label: "Danh sách dịch vụ", path: "/admin/dich-vu" },
        { id: "service-doctors", label: "Bác sĩ theo dịch vụ", path: "/admin/dich-vu/bac-si" },
      ],
    },
    {
      id: "appointments",
      label: "Quản lý lịch khám",
      icon: Calendar,
      submenu: [
        { id: "all-appointments", label: "Tất cả lịch khám", path: "/admin/lich-kham" },
        { id: "appointment-slots", label: "Khung giờ khám", path: "/admin/lich-kham/khung-gio" },
        { id: "pending-appointments", label: "Chờ xác nhận", path: "/admin/lich-kham/cho-xac-nhan" },
      ],
    },
  ];

  if (user.role === "super_admin") {
    menuItems.push({
      id: "users",
      label: "Quản lý admin",
      icon: UserPlus,
      path: "/admin/quan-ly-admin",
    });
  }

  return (
    <>
      <div
        ref={sidebarRef}
        className={`${sidebarOpen ? "w-64" : "w-16"} bg-white shadow-lg transition-all duration-300 flex flex-col`}
      >
        {/* Header */}
        <div className="p-3 border-b border-gray-200 flex justify-between items-center">
          <div className={`flex items-center ${!sidebarOpen && "justify-center"}`}>
            {sidebarOpen && (
              <>
                <img src={logo} alt="Logo phòng khám" className="w-10 h-10 object-contain rounded-lg" />
                <div className="ml-3">
                  <h1 className="text-lg font-bold text-gray-800">Hệ thống Admin</h1>
                  <p className="text-sm text-gray-500">Phòng khám Sao Vàng</p>
                </div>
              </>
            )}
          </div>

          {/* Nút toggle */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 overflow-visible">
          <ul className="space-y-1 px-1">
            {menuItems.map((item) => (
              <li key={item.id} className="relative">
                <button
                  onClick={(e) => {
                    if (item.submenu) {
                      toggleSubmenu(item.id, e);
                      if (!sidebarOpen) setActiveMenu(item.label);
                    } else {
                      setActiveMenu(item.label);
                      navigate(item.path);
                      setOpenSubmenu(null);
                    }
                  }}
                  className={`w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                    activeMenu === item.label || (!sidebarOpen && openSubmenu === item.id)
                      ? "bg-blue-200 text-blue-800 shadow-sm"
                      : "text-gray-700 hover:bg-blue-200 hover:text-blue-800"
                  }`}
                >
                  <item.icon className={`w-5 h-5 ${sidebarOpen ? "mr-3" : "mx-auto"}`} />
                  {sidebarOpen && (
                    <>
                      <span className="flex-1 text-left">{item.label}</span>
                      {item.submenu && (
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${openSubmenu === item.id ? "rotate-180" : ""}`}
                        />
                      )}
                    </>
                  )}
                </button>

                {item.submenu && openSubmenu === item.id && sidebarOpen && (
                  <ul className="mt-1 ml-8 space-y-1">
                    {item.submenu.map((subItem) => (
                      <li key={subItem.id}>
                        <button
                          onClick={() => {
                            setActiveMenu(subItem.label);
                            navigate(subItem.path);
                          }}
                          className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors ${
                            activeMenu === subItem.label
                              ? "bg-blue-200 text-blue-800 shadow-sm"
                              : "text-gray-700 hover:bg-blue-200 hover:text-blue-800"
                          }`}
                        >
                          {subItem.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="border-t border-gray-200 p-3">
          {sidebarOpen ? (
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-800">{user?.email}</p>
                <p className="text-xs text-gray-500">
                  <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                  Đang đăng nhập
                </p>
              </div>
              <button onClick={onLogout} className="p-2 rounded-md hover:bg-red-50 text-red-600 transition-colors">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleLogout}
              className="w-full flex justify-center p-2 rounded-md hover:bg-red-50 text-red-600 transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Floating submenu khi sidebar thu nhỏ */}
      {!sidebarOpen && openSubmenu && (
        <div
          className="floating-submenu absolute bg-white shadow-lg rounded-md py-2 z-50 ml-4"
          style={{ top: submenuPosition.top, left: submenuPosition.left }}
        >
          {menuItems
            .find((item) => item.id === openSubmenu)
            .submenu.map((subItem) => (
              <button
                key={subItem.id}
                onClick={() => {
                  setActiveMenu(subItem.label);
                  navigate(subItem.path);
                  setOpenSubmenu(null);
                }}
                className={`block w-full text-left px-4 py-2 text-sm rounded-md hover:bg-blue-50 hover:text-blue-600 ${
                  activeMenu === subItem.label ? "bg-blue-100 text-blue-700" : "text-gray-600"
                }`}
              >
                {subItem.label}
              </button>
            ))}
        </div>
      )}
    </>
  );
};

export default AdminSidebar;
