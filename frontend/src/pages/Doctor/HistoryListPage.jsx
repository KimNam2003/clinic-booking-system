import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { getAppointmentsByDoctor } from "../../services/api/appointment.api";

export default function HistoryList() {
  const [historyList, setHistoryList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterPatient, setFilterPatient] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const navigate = useNavigate();

  // Lấy dữ liệu khi mount component
  useEffect(() => {
    const fetchHistory = async () => {
      setLoading(true);
      try {
        const data = await getAppointmentsByDoctor("completed"); // API trả về res.data
        setHistoryList(data);
      } catch (error) {
        console.error("❌ Error fetching history:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  // Lọc dữ liệu theo patient name và ngày khám
  const filteredList = useMemo(() => {
    return historyList.filter((history) => {
      const patientMatch = history.patient.fullName.toLowerCase().includes(filterPatient.toLowerCase());
      const dateMatch = filterDate ? new Date(history.slot.endTime).toISOString().split("T")[0] === filterDate : true;
      return patientMatch && dateMatch;
    });
  }, [historyList, filterPatient, filterDate]);

  if (loading) return <div className="p-6">Đang tải...</div>;
  if (!historyList.length) return <div className="p-6">Chưa có lịch sử khám nào.</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Lịch sử khám bệnh</h1>

      {/* Bộ lọc */}
      <div className="flex flex-wrap gap-4 mb-6">
        <input
          type="text"
          placeholder="Tìm bệnh nhân..."
          value={filterPatient}
          onChange={(e) => setFilterPatient(e.target.value)}
          className="border px-3 py-2 rounded w-full md:w-1/3 focus:outline-none focus:ring focus:ring-blue-200"
        />
        <input
          type="date"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
          className="border px-3 py-2 rounded w-full md:w-1/4 focus:outline-none focus:ring focus:ring-blue-200"
        />
      </div>

      {/* Bảng lịch sử */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border border-gray-300 text-left">Bệnh nhân</th>
              <th className="px-4 py-2 border border-gray-300 text-left">Ngày khám</th>
              <th className="px-4 py-2 border border-gray-300 text-left">Bác sĩ</th>
              <th className="px-4 py-2 border border-gray-300 text-left">Dịch vụ</th>
              <th className="px-4 py-2 border border-gray-300 text-left">Giá</th>
              <th className="px-4 py-2 border border-gray-300 text-left">Trạng thái</th>
              <th className="px-4 py-2 border border-gray-300 text-center">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {filteredList.length ? (
              filteredList.map((history) => (
                <tr key={history.id} className="bg-white hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-2 border border-gray-300">{history.patient.fullName}</td>
                  <td className="px-4 py-2 border border-gray-300">
                    {new Date(history.slot.endTime).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-2 border border-gray-300">{history.slot.schedule.doctor.fullName}</td>
                  <td className="px-4 py-2 border border-gray-300">{history.slot.service.name}</td>
                  <td className="px-4 py-2 border border-gray-300">{Number(history.price).toLocaleString()}₫</td>
                  <td
                    className={`px-4 py-2 border border-gray-300 font-semibold ${
                      history.status === "completed" ? "text-green-600" : "text-yellow-600"
                    }`}
                  >
                    {history.status === "completed" ? "Hoàn thành" : history.status}
                  </td>
                  <td className="px-4 py-2 border border-gray-300 text-center">
                    <button
                      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                      onClick={() => navigate(`/bac-si/lich-hen/${history.id}`)}
                    >
                      Xem chi tiết
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center text-gray-500 border border-gray-300">
                  Không tìm thấy lịch sử phù hợp.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
