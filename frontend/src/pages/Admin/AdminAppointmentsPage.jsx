import { useEffect, useState, useMemo } from "react";
import { getAppointments } from "../../services/api/appointment.api";

export default function AdminAppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState("");

  // Lấy tất cả lịch hẹn có status = confirmed
  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const res = await getAppointments(undefined, "confirmed");
      setAppointments(res.data);
    } catch (err) {
      console.error("❌ Lỗi khi load lịch hẹn:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  // Danh sách bác sĩ unique
  const doctors = useMemo(() => {
    const list = appointments.map((a) => a.slot.schedule.doctor);
    const unique = list.filter((d, idx, arr) => arr.findIndex((x) => x.id === d.id) === idx);
    return unique;
  }, [appointments]);

  // Lọc thêm theo ngày + bác sĩ nếu có chọn
  const filteredAppointments = useMemo(() => {
    return appointments.filter((a) => {
      const dateStr = new Date(a.slot?.startTime).toISOString().split("T")[0];
      if (selectedDate && dateStr !== selectedDate) return false;
      if (selectedDoctor && a.doctor?.id !== Number(selectedDoctor)) return false;
      return true;
    });
  }, [appointments, selectedDate, selectedDoctor]);

  const formatDateTime = (dt) =>
    new Date(dt).toLocaleString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    });

  const formatPrice = (price) => price?.toLocaleString("vi-VN", { style: "currency", currency: "VND" }) || "N/A";

  if (loading) return <div className="p-6">⏳ Đang tải danh sách lịch hẹn...</div>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">📅 Danh sách lịch hẹn sắp tới</h1>

      {/* Bộ lọc */}
      <div className="flex items-center space-x-3">
        {/* Lọc theo ngày */}
        <input
          type="date"
          className="border px-3 py-2 rounded focus:outline-none focus:ring focus:ring-blue-200"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />

        {/* Lọc theo bác sĩ */}
        <select
          className="border px-3 py-2 rounded focus:outline-none focus:ring focus:ring-blue-200"
          value={selectedDoctor}
          onChange={(e) => setSelectedDoctor(e.target.value)}
        >
          <option value="">-- Tất cả bác sĩ --</option>
          {doctors.map((d) => (
            <option key={d.id} value={d.id}>
              {d.fullName}
            </option>
          ))}
        </select>

        {(selectedDate || selectedDoctor) && (
          <button
            onClick={() => {
              setSelectedDate("");
              setSelectedDoctor("");
            }}
            className="px-3 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            ❌ Xóa lọc
          </button>
        )}
      </div>

      {/* Bảng danh sách */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 rounded-lg border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border border-gray-300 text-left">Bệnh nhân</th>
              <th className="px-4 py-2 border border-gray-300 text-left">Bác sĩ</th>
              <th className="px-4 py-2 border border-gray-300 text-left">Dịch vụ</th>
              <th className="px-4 py-2 border border-gray-300 text-left">Giá khám</th>
              <th className="px-4 py-2 border border-gray-300 text-left">Giờ khám</th>
              <th className="px-4 py-2 border border-gray-300 text-left">Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {filteredAppointments.length ? (
              filteredAppointments.map((a) => (
                <tr key={a.id} className="bg-white hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-2 border border-gray-300">{a.patient?.fullName}</td>
                  <td className="px-4 py-2 border border-gray-300">{a.slot.schedule.doctor?.fullName}</td>
                  <td className="px-4 py-2 border border-gray-300">{a.slot?.service?.name || "N/A"}</td>
                  <td className="px-4 py-2 border border-gray-300">{formatPrice(a.slot?.service?.price)}</td>
                  <td className="px-4 py-2 border border-gray-300">{formatDateTime(a.slot?.startTime)}</td>
                  <td className="px-4 py-2 border border-gray-300">
                    <span className="px-2 py-1 rounded text-sm bg-green-100 text-green-700">Đã xác nhận</span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-gray-500 border border-gray-300 italic">
                  Không có lịch hẹn nào phù hợp
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
