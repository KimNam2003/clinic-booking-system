import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/useAuth";
import { createDayOff, deleteDayOff, getDayOffsByDoctor } from "../../services/api/doctorOffDay.api";

export default function DoctorDayOffPage() {
  const { user } = useAuth(); // 👈 lấy thông tin user từ context
  const doctorId = user?.roleId;

  const [dayOffs, setDayOffs] = useState([]);
  const [newDayOff, setNewDayOff] = useState({ date: "", reason: "" });

  // Load danh sách ngày nghỉ
  const loadDayOffs = async () => {
    if (!user) return;
    try {
      const res = await getDayOffsByDoctor(doctorId);
      setDayOffs(res);
    } catch (err) {
      console.error("Error loading day offs:", err);
      alert(err.message);
    }
  };

  useEffect(() => {
    loadDayOffs();
  }, [doctorId]); // reload khi user thay đổi

  // Gửi yêu cầu nghỉ
  const handleSubmit = async () => {
    if (!newDayOff.date) {
      alert("Vui lòng chọn ngày nghỉ");
      return;
    }
    try {
      await createDayOff({ doctorId, ...newDayOff });
      setNewDayOff({ date: "", reason: "" });
      loadDayOffs();
    } catch (err) {
      console.error("Error creating day off:", err);
      alert(err.message);
    }
  };

  // Hủy yêu cầu nghỉ
  const handleCancel = async (id) => {
    if (!window.confirm("Bạn có chắc muốn hủy yêu cầu này?")) return;
    try {
      await deleteDayOff(id);
      loadDayOffs();
    } catch (err) {
      console.error("Error deleting day off:", err);
      alert(err.message);
    }
  };

  // Render badge trạng thái
  const renderStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return <span className="px-2 py-1 text-xs rounded bg-yellow-100 text-yellow-800">Chờ duyệt</span>;
      case "confirmed":
        return <span className="px-2 py-1 text-xs rounded bg-green-100 text-green-800">Đã duyệt</span>;
      case "rejected":
        return <span className="px-2 py-1 text-xs rounded bg-red-100 text-red-800">Bị từ chối</span>;
      default:
        return status;
    }
  };

  if (!user) {
    return <p className="text-center mt-10 text-gray-500">Đang tải thông tin người dùng...</p>;
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">📅 Ngày nghỉ của tôi</h1>

      {/* Form đăng ký ngày nghỉ */}
      <div className="bg-white shadow-md rounded-2xl p-6 mb-6 border border-gray-100">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">🗓️</span>
          <h2 className="text-lg font-semibold">Đăng ký ngày nghỉ</h2>
        </div>

        <div className="flex flex-col gap-5">
          {/* Ngày nghỉ */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Chọn ngày nghỉ</label>
            <input
              type="date"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              value={newDayOff.date}
              onChange={(e) => setNewDayOff({ ...newDayOff, date: e.target.value })}
            />
          </div>

          {/* Lý do */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Lý do nghỉ (tùy chọn)</label>
            <textarea
              placeholder="Ví dụ: Khám bệnh cá nhân, nghỉ phép, việc gia đình..."
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              rows={3}
              value={newDayOff.reason}
              onChange={(e) => setNewDayOff({ ...newDayOff, reason: e.target.value })}
            />
          </div>

          {/* Nút đăng ký */}
          <button
            onClick={handleSubmit}
            disabled={!newDayOff.date}
            className={`w-fit px-5 py-2 rounded-lg font-medium text-white transition ${
              newDayOff.date ? "bg-blue-600 hover:bg-blue-700 shadow-sm" : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            Gửi yêu cầu nghỉ
          </button>
        </div>
      </div>

      {/* Danh sách ngày nghỉ */}
      <div className="bg-white shadow rounded p-4">
        <h2 className="font-semibold mb-4">Danh sách ngày nghỉ</h2>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2 text-left">STT</th>
              <th className="border px-4 py-2 text-left">Ngày nghỉ</th>
              <th className="border px-4 py-2 text-left">Lý do</th>
              <th className="border px-4 py-2 text-left">Trạng thái</th>
              <th className="border px-4 py-2 text-left">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {dayOffs.map((d, index) => (
              <tr key={d.id}>
                <td className="border px-4 py-2">{index + 1}</td>
                <td className="border px-4 py-2">{new Date(d.date).toLocaleDateString("vi-VN")}</td>
                <td className="border px-4 py-2">{d.reason || "-"}</td>
                <td className="border px-4 py-2">{renderStatusBadge(d.status)}</td>
                <td className="border px-4 py-2">
                  {d.status === "pending" ? (
                    <button
                      onClick={() => handleCancel(d.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Hủy
                    </button>
                  ) : (
                    "-"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
