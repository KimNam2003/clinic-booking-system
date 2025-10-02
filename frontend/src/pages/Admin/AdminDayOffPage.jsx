import React, { useEffect, useState, useMemo } from "react";
import { getAllDayOffs, updateDayOffStatus } from "../../services/api/doctorOffDay.api";
import { CheckCircle, XCircle } from "lucide-react";

export default function AdminDayOffPage() {
  const [dayOffs, setDayOffs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState("");

  // Load tất cả đơn nghỉ
  const loadDayOffs = async () => {
    setLoading(true);
    try {
      const res = await getAllDayOffs();
      setDayOffs(res);
    } catch (err) {
      console.error("Error loading day offs:", err);
      alert(err.message);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadDayOffs();
  }, []);

  // Admin duyệt hoặc từ chối
  const handleAction = async (id, status) => {
    try {
      await updateDayOffStatus(id, status);
      loadDayOffs();
    } catch (err) {
      console.error("Error updating day off:", err);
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

  // Lọc theo ngày
  const filteredDayOffs = useMemo(() => {
    return dayOffs.filter((d) => {
      if (!selectedDate) return true;
      const dateStr = new Date(d.date).toISOString().split("T")[0];
      return dateStr === selectedDate;
    });
  }, [dayOffs, selectedDate]);

  if (loading) return <p className="p-6 text-gray-500">⏳ Đang tải danh sách đơn nghỉ...</p>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">📋 Quản lý đơn nghỉ của bác sĩ</h1>

      {/* Bộ lọc ngày */}
      <div className="flex items-center space-x-3">
        <input
          type="date"
          className="border px-3 py-2 rounded focus:outline-none focus:ring focus:ring-blue-200"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />
        {selectedDate && (
          <button onClick={() => setSelectedDate("")} className="px-3 py-2 bg-gray-200 rounded hover:bg-gray-300">
            ❌ Xóa lọc
          </button>
        )}
      </div>

      {/* Bảng danh sách */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 rounded-lg border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border border-gray-300 text-left">Bác sĩ</th>
              <th className="px-4 py-2 border border-gray-300 text-left">Ngày nghỉ</th>
              <th className="px-4 py-2 border border-gray-300 text-left">Lý do</th>
              <th className="px-4 py-2 border border-gray-300 text-left">Trạng thái</th>
              <th className="px-4 py-2 border border-gray-300 text-center">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {filteredDayOffs.length ? (
              filteredDayOffs.map((d) => (
                <tr key={d.id} className="bg-white hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-2 border border-gray-300">{d.doctor.fullName || `Bác sĩ #${d.doctorId}`}</td>
                  <td className="px-4 py-2 border border-gray-300">{new Date(d.date).toLocaleDateString("vi-VN")}</td>
                  <td className="px-4 py-2 border border-gray-300">{d.reason || "-"}</td>
                  <td className="px-4 py-2 border border-gray-300">{renderStatusBadge(d.status)}</td>
                  <td className="px-4 py-2 border border-gray-300 text-center">
                    {d.status === "pending" ? (
                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={() => handleAction(d.id, "confirmed")}
                          className="flex items-center gap-1 px-4 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition0"
                        >
                          <CheckCircle size={6} /> Duyệt
                        </button>
                        <button
                          onClick={() => handleAction(d.id, "rejected")}
                          className="flex items-center gap-1 px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
                        >
                          <XCircle size={6} /> Từ chối
                        </button>
                      </div>
                    ) : (
                      "-"
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-gray-500 border border-gray-300 italic">
                  Không có đơn nghỉ phù hợp
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
