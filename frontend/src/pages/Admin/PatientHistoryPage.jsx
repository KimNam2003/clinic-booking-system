import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Users, ArrowLeft, Edit } from "lucide-react";
import { getAppointments } from "../../services/api/appointment.api";

const PatientHistoryPage = () => {
  const { patientId } = useParams();
  console.log("patientId", patientId);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [appointments, setAppointments] = useState([]);

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const res = await getAppointments(patientId);
      setAppointments(res.data || []);
      console.log("patient", res.data);
    } catch (err) {
      console.error("Lỗi khi tải lịch sử khám:", err);
      setError("Không thể tải lịch sử khám bệnh");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [patientId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Users className="w-10 h-10 animate-spin text-blue-500" />
      </div>
    );
  }

  if (error) {
    return <div className="text-red-600 text-center mt-10">{error}</div>;
  }

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center mb-6 space-x-4">
        <button
          onClick={() => navigate(`/admin/patients`)}
          className="flex items-center space-x-1 text-blue-500 hover:underline"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Quay lại</span>
        </button>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Users className="w-6 h-6 text-blue-500" /> Lịch sử khám bệnh
        </h1>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border rounded-lg shadow-sm">
        <table className="min-w-full bg-white divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Ngày khám</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Bác sĩ</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Dịch vụ</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Trạng thái</th>
              <th className="px-4 py-2 text-center text-sm font-medium text-gray-700">Hành động</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {appointments.length > 0 ? (
              appointments.map((a) => (
                <tr key={a.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2">{new Date(a.slot.startTime).toLocaleDateString()}</td>
                  <td className="px-4 py-2">{a.slot.schedule.doctor.fullName}</td>
                  <td className="px-4 py-2">{a.slot.service.name}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                        a.status === "confirmed"
                          ? "bg-green-100 text-green-700"
                          : a.status === "pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : a.status === "cancelled"
                          ? "bg-red-100 text-red-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {a.status.charAt(0).toUpperCase() + a.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-center">
                    <button
                      onClick={() => navigate(`/admin/lich-hen/${a.id}/lich-su-kham`)}
                      className="flex items-center justify-center gap-1 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
                    >
                      <Edit className="w-4 h-4" /> Xem chi tiết
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="text-center py-4 text-gray-500">
                  Không có lịch sử khám
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PatientHistoryPage;
