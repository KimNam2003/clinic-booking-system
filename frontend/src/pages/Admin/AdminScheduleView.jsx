// pages/AdminScheduleView.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../constants/constant";

const weekdayMap = {
  Sunday: "CN",
  Monday: "2",
  Tuesday: "3",
  Wednesday: "4",
  Thursday: "5",
  Friday: "6",
  Saturday: "7",
};

export default function AdminScheduleView() {
  const [allDoctors, setAllDoctors] = useState([]);
  const [selectedDoctorId, setSelectedDoctorId] = useState("");
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(false);

  // Lấy danh sách bác sĩ
  useEffect(() => {
    axios
      .get(`${BASE_URL}/doctors`)
      .then(({ data }) => setAllDoctors(data.data || []))
      .catch(console.error);
  }, []);

  // Lấy lịch trình khi chọn bác sĩ
  useEffect(() => {
    if (!selectedDoctorId) {
      setSchedules([]);
      return;
    }
    setLoading(true);
    axios
      .get(`${BASE_URL}/schedules`, { params: { doctorId: selectedDoctorId } })
      .then(({ data }) => setSchedules(data.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [selectedDoctorId]);

  const formatTime = (t) => (t ? t.slice(0, 5) : "");

  // Tìm bác sĩ đã chọn
  const selectedDoctor = allDoctors.find((d) => d.id === Number(selectedDoctorId));

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">📅 Xem lịch trình bác sĩ</h1>

      {/* Chọn bác sĩ */}
      <select
        className="border px-3 py-2 rounded focus:outline-none focus:ring focus:ring-blue-200"
        value={selectedDoctorId}
        onChange={(e) => setSelectedDoctorId(e.target.value)}
      >
        <option value="">-- Chọn bác sĩ --</option>
        {allDoctors.map((d) => (
          <option key={d.id} value={d.id}>
            {d.fullName} ({d.specialty?.name || "N/A"})
          </option>
        ))}
      </select>

      {/* Thông tin bác sĩ */}
      {selectedDoctor && (
        <div className="flex items-center gap-3 mt-3 bg-gray-50 p-3 rounded-lg shadow-sm">
          <img
            src={selectedDoctor.avatarUrl ? `${BASE_URL}${selectedDoctor.avatarUrl}` : "/default-avatar.png"}
            alt="Avatar bác sĩ"
            className="w-20 h-20 rounded-full object-cover"
          />
          <div>
            <p className="text-l font-semibold text-gray-800">{selectedDoctor.fullName}</p>
            <p className="text-xm text-gray-500">{selectedDoctor.specialty?.name}</p>
          </div>
        </div>
      )}

      {/* Bảng lịch trình */}
      {selectedDoctor && (
        <div className="overflow-x-auto mt-4">
          {loading ? (
            <p>⏳ Đang tải lịch trình...</p>
          ) : schedules.length ? (
            <table className="min-w-full border border-gray-300 rounded-lg border-collapse">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border px-3 py-2 text-left">Thứ</th>
                  <th className="border px-3 py-2 text-left">Giờ bắt đầu</th>
                  <th className="border px-3 py-2 text-left">Giờ kết thúc</th>
                </tr>
              </thead>
              <tbody>
                {schedules.map((s) => (
                  <tr key={s.id} className="hover:bg-gray-50">
                    <td className="border px-3 py-2">{weekdayMap[s.weekday]}</td>
                    <td className="border px-3 py-2">{formatTime(s.startTime)}</td>
                    <td className="border px-3 py-2">{formatTime(s.endTime)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-gray-500 mt-2 italic">Chưa có lịch trình nào</p>
          )}
        </div>
      )}
    </div>
  );
}
