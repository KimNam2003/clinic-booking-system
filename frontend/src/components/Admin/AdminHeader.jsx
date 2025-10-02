import { useState, useRef, useEffect } from "react";
import { Bell, Search, ChevronDown, User, Settings, LogOut } from "lucide-react";

export default function AdminHeader({ title, user, logOut }) {
  const [openDropdown, setOpenDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // Đóng dropdown khi click ra ngoài
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 pt-4.5 pb-4">
      <div className="flex items-center justify-between">
        {/* Left - Title + Info */}
        <div className="flex items-center space-x-4">
          <h2 className="text-2xl font-bold text-gray-800 capitalize">{title}</h2>
          <div className="hidden md:flex items-center space-x-2 text-sm text-gray-500">
            <span>Phòng khám đa khoa Sao Vàng</span>
            <span>•</span>
            <span>{new Date().toLocaleDateString("vi-VN")}</span>
          </div>
        </div>

        {/* Right - Search + Notification + User */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Tìm kiếm..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg 
                         focus:ring-2 focus:ring-yellow-500 focus:border-transparent
                         text-sm"
            />
          </div>

          {/* Notifications */}
          <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* User Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setOpenDropdown(!openDropdown)}
              className="flex items-center space-x-2 cursor-pointer"
            >
              <img
                src={user?.avatarUrl ? user.avatarUrl : `https://ui-avatars.com/api/?name=${user?.fullName || "Admin"}`}
                alt={user?.fullName || "Admin Avatar"}
                className="w-8 h-8 rounded-full border"
              />
              <span className="hidden md:block text-sm font-medium text-gray-700">{user?.fullName || "Admin"}</span>
              <ChevronDown
                className={`w-4 h-4 text-gray-400 transition-transform ${openDropdown ? "rotate-180" : ""}`}
              />
            </button>

            {/* Dropdown menu */}
            {openDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg border border-gray-100 py-2 z-50">
                <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                  <User className="w-4 h-4 mr-2 text-gray-500" />
                  Thông tin cá nhân
                </button>
                <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                  <Settings className="w-4 h-4 mr-2 text-gray-500" />
                  Cài đặt
                </button>
                <button
                  onClick={logOut}
                  className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  <LogOut className="w-4 h-4 mr-2 text-red-500" />
                  Đăng xuất
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
