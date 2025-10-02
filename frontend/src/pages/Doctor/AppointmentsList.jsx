import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import { getAppointmentsByDoctor } from "../../services/api/appointment.api";

export default function AppointmentsList() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState("");

  // Lấy tất cả lịch hẹn từ API
  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const data = await getAppointmentsByDoctor(); // API trả về res.data
      setAppointments(data);
    } catch (err) {
      console.error("❌ Lỗi khi load lịch hẹn:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchAppointments();
  }, [user]);

  // Lọc theo trạng thái và ngày
  const filteredAppointments = useMemo(() => {
    return appointments.filter((a) => {
      if (a.status !== "confirmed") return false; // chỉ lấy đã xác nhận
      if (selectedDate) {
        const dateStr = new Date(a.slot?.startTime).toISOString().split("T")[0];
        if (dateStr !== selectedDate) return false;
      }
      return true;
    });
  }, [appointments, selectedDate]);

  const formatDateTime = (dt) =>
    new Date(dt).toLocaleString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

  if (loading) {
    return <div className="p-6">⏳ Đang tải...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">📅 Danh sách lịch hẹn</h1>

      {/* Bộ lọc ngày */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-3">
        <input
          type="date"
          className="border px-3 py-2 rounded focus:outline-none focus:ring focus:ring-blue-200"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />
      </div>

      {/* Table view (desktop / tablet) */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="min-w-full border border-gray-300 rounded-lg border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border border-gray-300 text-left">Bệnh nhân</th>
              <th className="px-4 py-2 border border-gray-300 text-left hidden sm:table-cell">Dịch vụ</th>
              <th className="px-4 py-2 border border-gray-300 text-left hidden md:table-cell">Giờ khám</th>
              <th className="px-4 py-2 border border-gray-300 text-left hidden lg:table-cell">Trạng thái</th>
              <th className="px-4 py-2 border border-gray-300 text-center">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {filteredAppointments.length ? (
              filteredAppointments.map((a) => (
                <tr key={a.id} className="bg-white hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-2 border border-gray-300">{a.patient?.fullName}</td>
                  <td className="px-4 py-2 border border-gray-300 hidden sm:table-cell">
                    {a.slot?.service?.name || "N/A"}
                  </td>
                  <td className="px-4 py-2 border border-gray-300 hidden md:table-cell">
                    {formatDateTime(a.slot?.startTime)}
                  </td>
                  <td className="px-4 py-2 border border-gray-300 hidden lg:table-cell">
                    <span className="px-2 py-1 rounded text-sm bg-green-100 text-green-700">Đã xác nhận</span>
                  </td>
                  <td className="px-4 py-2 border border-gray-300 text-center">
                    <Link
                      to={`/bac-si/lich-hen/${a.id}`}
                      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                    >
                      Khám
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-gray-500 border border-gray-300">
                  Không tìm thấy lịch hẹn phù hợp.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Card view (mobile) */}
      <div className="sm:hidden space-y-4">
        {filteredAppointments.length ? (
          filteredAppointments.map((a) => (
            <div key={a.id} className="border rounded-lg p-4 bg-white shadow-sm">
              <p className="font-medium">{a.patient?.fullName}</p>
              <p className="text-sm text-gray-500">{a.slot?.service?.name || "N/A"}</p>
              <p className="text-sm text-gray-500">{formatDateTime(a.slot?.startTime)}</p>
              <p>
                <span className="px-2 py-1 rounded text-sm bg-green-100 text-green-700">Đã xác nhận</span>
              </p>
              <Link
                to={`/bac-si/lich-hen/${a.id}`}
                className="mt-2 inline-block bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
              >
                Khám
              </Link>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">Không tìm thấy lịch hẹn phù hợp.</p>
        )}
      </div>
    </div>
  );
}
