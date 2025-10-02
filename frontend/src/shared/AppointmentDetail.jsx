import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getAppointmentById, updateAppointmentStatus } from "../services/api/appointment.api";
import { createMedicalHistory, updateMedicalHistory } from "../services/api/medicalHistoryApi";
import { GENDER_LABELS } from "../components/Patient/BookingModal";
import { exportAppointmentPDF } from "./exportAppointmentPDF";

export default function AppointmentDetail({ mode }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [appointment, setAppointment] = useState(null);
  const [diagnosis, setDiagnosis] = useState("");
  const [prescription, setPrescription] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);

  // Load appointment
  useEffect(() => {
    if (!id) return;
    async function fetchData() {
      try {
        const res = await getAppointmentById(id);
        const data = res.data;
        setAppointment(data);
        if (data.medicalHistory) {
          setDiagnosis(data.medicalHistory.diagnosis || "");
          setPrescription(data.medicalHistory.prescription || "");
          setSummary(data.medicalHistory.summary || "");
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id]);

  const handleCompleteClick = async () => {
    if (!appointment) return;
    try {
      await createMedicalHistory({
        appointmentId: appointment.id,
        diagnosis,
        prescription,
        summary,
      });
      await updateAppointmentStatus(appointment.id, "completed");
      alert("Hoàn thành lịch khám!");
      navigate("/bac-si/lich-su-kham");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Lỗi tạo lịch sử khám.");
    }
  };

  const handleEditClick = () => {
    setEditMode(true);
  };

  const handleSaveClick = async () => {
    if (!appointment || !appointment.medicalHistory) return;

    try {
      await updateMedicalHistory(appointment.medicalHistory.id, {
        diagnosis,
        prescription,
        summary,
      });

      setEditMode(false);
      alert("Chỉnh sửa thành công");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Lỗi lưu kết quả khám.");
    }
  };
  if (loading) return <div className="text-left py-10">Đang tải...</div>;
  if (!appointment) return <div className="text-left py-10">Không tìm thấy lịch hẹn</div>;

  const { patient, slot, status } = appointment;
  const service = slot?.service;
  const doctor = slot?.schedule?.doctor;
  const isCompleted = status === "completed";

  return (
    <div className="max-w-4xl mx-0 p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-4 text-left">Chi tiết khám bệnh</h1>

      {/* Bệnh nhân */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4 text-blue-600">Bệnh nhân</h2>
        <div className="grid grid-cols-2 gap-4 text-gray-700">
          <p>
            <span className="font-semibold">Họ tên:</span> {patient.fullName}
          </p>
          <p>
            <span className="font-semibold">Ngày sinh:</span> {patient.dateOfBirth}
          </p>
          <p>
            <span className="font-semibold">Số điện thoại:</span> {patient.phone}
          </p>
          <p>
            <span className="font-semibold">Giới tính:</span> {GENDER_LABELS[patient.gender] || "Khác"}
          </p>
        </div>
      </div>

      {/* Lịch hẹn */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4 text-green-600">Thông tin lịch hẹn</h2>
        <div className="grid grid-cols-2 gap-4 text-gray-700">
          <p>
            <span className="font-semibold">Dịch vụ:</span> {service?.name}
          </p>
          <p>
            <span className="font-semibold">Giá:</span> {appointment.price.toLocaleString("vi-VN")} VND
          </p>
          <p>
            <span className="font-semibold">Bác sĩ:</span> {doctor?.fullName}
          </p>
          <p>
            <span className="font-semibold">Thời gian:</span> {new Date(slot.startTime).toLocaleString()} -{" "}
            {new Date(slot.endTime).toLocaleTimeString()}
          </p>
          <p className="col-span-2">
            <span className="font-semibold">Ghi chú:</span> {appointment.note || "Không có"}
          </p>
          <p className="col-span-2">
            <span className="font-semibold">Mô tả bác sĩ:</span> {doctor?.description}
          </p>
        </div>
      </div>

      {/* Kết quả khám */}
      {(status === "confirmed" || status === "completed") && (
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-purple-600">Kết quả khám</h2>
          {mode === "doctor" && (editMode || !isCompleted) ? (
            <div className="space-y-4">
              <div>
                <label className="block font-semibold mb-1">Chẩn đoán</label>
                <textarea
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-purple-300"
                  rows={3}
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  placeholder="Nhập chẩn đoán"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Kê đơn thuốc</label>
                <textarea
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-purple-300"
                  rows={3}
                  value={prescription}
                  onChange={(e) => setPrescription(e.target.value)}
                  placeholder="Nhập kê đơn"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Tóm tắt khám</label>
                <textarea
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-purple-300"
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Nhập tóm tắt khám"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-2 text-gray-700">
              <p>
                <span className="font-semibold">Chẩn đoán:</span> {diagnosis || "Chưa có"}
              </p>
              <p>
                <span className="font-semibold">Kê đơn thuốc:</span> {prescription || "Chưa có"}
              </p>
              <p>
                <span className="font-semibold">Tóm tắt:</span> {summary || "Chưa có"}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Nút thao tác */}
      <div className="flex flex-wrap gap-4">
        <button
          className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-6 rounded"
          onClick={() => navigate(-1)}
        >
          Quay lại
        </button>

        {/* Chưa hoàn thành */}
        {mode === "doctor" && !isCompleted && (
          <button
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded shadow"
            onClick={handleCompleteClick}
          >
            Hoàn thành
          </button>
        )}

        {/* Đã hoàn thành & không edit */}
        {mode === "doctor" && isCompleted && !editMode && (
          <>
            <button
              className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-6 rounded shadow"
              onClick={handleEditClick}
            >
              Sửa
            </button>

            <button
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded shadow"
              onClick={() => exportAppointmentPDF(appointment, diagnosis, prescription, summary, GENDER_LABELS)}
            >
              Xuất PDF
            </button>
          </>
        )}

        {/* Đang edit */}
        {mode === "doctor" && isCompleted && editMode && (
          <button
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded shadow"
            onClick={handleSaveClick}
          >
            Lưu
          </button>
        )}
      </div>
    </div>
  );
}
