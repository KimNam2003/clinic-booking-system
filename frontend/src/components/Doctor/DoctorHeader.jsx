import React, { useEffect, useState, useRef } from "react";
import { BellIcon, Cog6ToothIcon, UserIcon } from "@heroicons/react/24/outline";
import { LogOut } from "lucide-react"; // Hoặc LogOutIcon nếu dùng heroicons
import { getDoctorById2 } from "../../services/api/doctor.api";
import { BASE_URL } from "../../constants/constant";
import { useNavigate } from "react-router-dom";

export default function DoctorHeader({ title = "Trang chủ", user, logOut, unreadNotifications = 0 }) {
  const [doctorInfo, setDoctorInfo] = useState(null);
  const [openDropdown, setOpenDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== "doctor") return;

    getDoctorById2(user.roleId)
      .then((data) => setDoctorInfo(data.data))
      .catch((err) => {
        console.error("Failed to fetch doctor info:", err);
        setDoctorInfo(null);
      });
  }, [user]);

  // Đóng dropdown khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="bg-white px-6 py-4 flex items-center justify-between border-b border-gray-200">
      {/* Title */}
      <h2 className="text-2xl font-bold text-gray-800">{title}</h2>

      {/* Search */}
      <div className="flex-1 mx-6 max-w-xs">
        <input
          type="search"
          placeholder="Tìm bệnh nhân, lịch hẹn hoặc hồ sơ khám"
          className="w-full border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Icons + Avatar */}
      <div className="flex items-center space-x-6 text-gray-600 relative" ref={dropdownRef}>
        <button aria-label="Thông báo" className="relative hover:text-indigo-600">
          <BellIcon className="h-6 w-6" />
          {unreadNotifications > 0 && (
            <span className="absolute -top-1 -right-1 text-xs bg-red-500 text-white rounded-full px-1">
              {unreadNotifications}
            </span>
          )}
        </button>

        <button aria-label="Cài đặt" className="hover:text-indigo-600">
          <Cog6ToothIcon className="h-6 w-6" />
        </button>

        {/* Avatar + dropdown */}
        <div className="relative">
          <img
            onClick={() => setOpenDropdown(!openDropdown)}
            src={`${BASE_URL}${doctorInfo?.avatarUrl || "/default-avatar.png"}`}
            alt={doctorInfo?.name || "Bác sĩ"}
            className="h-10 w-10 rounded-full object-cover cursor-pointer"
            title={doctorInfo?.name || "Bác sĩ"}
          />

          {openDropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg border border-gray-100 py-2 z-50">
              <button
                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                onClick={() => {
                  navigate("/bac-si/thong-tin-ca-nhan");
                  setOpenDropdown(false); // Đóng dropdown sau khi click
                }}
              >
                <UserIcon className="w-4 h-4 mr-2 text-gray-500" />
                Thông tin cá nhân
              </button>

              <button
                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                onClick={() => setOpenDropdown(false)} // Đóng dropdown khi click
              >
                <Cog6ToothIcon className="w-4 h-4 mr-2 text-gray-500" />
                Cài đặt
              </button>

              <button
                onClick={() => {
                  logOut();
                  setOpenDropdown(false); // Đóng dropdown khi đăng xuất
                }}
                className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                <LogOut className="w-4 h-4 mr-2 text-red-500" />
                Đăng xuất
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
