import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAppointments } from "../../services/api/appointment.api";
import { BASE_URL } from "../../constants/constant";
import { CalendarDays, Clock, User, Stethoscope } from "lucide-react";

export default function AppointmentHistory() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await getAppointments(undefined, "completed");
        setAppointments(res.data || []);
      } catch (error) {
        alert("❌ Không thể tải lịch sử khám");
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  if (loading) return <p className="text-center mt-10 text-lg animate-pulse">⏳ Đang tải...</p>;

  if (appointments.length === 0)
    return <p className="text-center mt-10 text-lg text-gray-500">Chưa có lịch sử khám nào.</p>;

  const statusColors = {
    pending: "bg-yellow-100 text-yellow-800",
    confirmed: "bg-cyan-100 text-cyan-800",
    completed: "bg-green-100 text-green-800",
    cancelled: "bg-red-100 text-red-800",
  };

  const formatDateVN = (isoString) => {
    if (!isoString) return "";
    const date = new Date(isoString);
    return date.toLocaleDateString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
  };

  const formatTimeVN = (isoString) => {
    if (!isoString) return "";
    const date = new Date(isoString);
    const timeString = date.toLocaleTimeString("en-US", {
      timeZone: "Asia/Ho_Chi_Minh",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
    return timeString;
  };
  const statusLabels = {
    pending: "Đang chờ",
    confirmed: "Đã xác nhận",
    completed: "Đã hoàn thành", // <-- thay đổi ở đây
    cancelled: "Đã hủy",
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 space-y-6">
      <h2 className="text-3xl font-bold mb-4 text-cyan-700 text-center">📋 Lịch sử khám</h2>

      {appointments.map((appointment) => {
        const doctor = appointment.slot.schedule.doctor;
        const slot = appointment.slot;
        const status = appointment.status?.toLowerCase();

        return (
          <div
            key={appointment.id}
            className="flex flex-col sm:flex-row justify-between items-center p-4 bg-white rounded-2xl shadow hover:shadow-lg transition"
          >
            {/* Thông tin bác sĩ & slot */}
            <div className="flex items-center gap-4">
              {doctor.avatarUrl ? (
                <img
                  src={`${BASE_URL}/${doctor.avatarUrl}`}
                  alt={doctor.fullName}
                  className="w-20 h-20 rounded-full object-cover border-2 border-cyan-500"
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-cyan-200 flex items-center justify-center text-3xl">
                  <User size={32} />
                </div>
              )}

              <div>
                <p className="text-lg font-semibold">{doctor.fullName}</p>
                <p className="text-gray-600 flex items-center gap-1">
                  <Stethoscope size={16} /> {doctor.specialty?.name || "Chưa cập nhật"}
                </p>
                <p className="text-gray-600 flex items-center gap-1">
                  <CalendarDays size={16} /> {formatDateVN(slot.startTime)}
                </p>
                <p className="text-gray-600 flex items-center gap-1">
                  <Clock size={16} /> {formatTimeVN(slot.startTime)} - {formatTimeVN(slot.endTime)}
                </p>
                <p className="text-gray-600 font-medium mt-1">Dịch vụ: {slot.service?.name}</p>
              </div>
            </div>

            {/* Trạng thái & nút chi tiết */}
            <div className="flex flex-col sm:items-end gap-2 mt-4 sm:mt-0">
              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  statusColors[status] || "bg-gray-100 text-gray-800"
                }`}
              >
                {statusLabels[status] || "Không xác định"}
              </span>

              <button
                onClick={() => navigate(`/chi-tiet-kham/${appointment.id}`)}
                className="mt-2 py-2 px-5 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition"
              >
                🔍 Chi tiết
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
