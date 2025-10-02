import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { getAppointmentById } from "../../services/api/appointment.api";

const PaymentSuccess = () => {
  const { appointmentId } = useParams();
  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAppointment = async () => {
      try {
        const res = await getAppointmentById(appointmentId);
        console.log("res.data", res.data);
        setAppointment(res.data);
      } catch (err) {
        console.error("Lỗi khi lấy thông tin lịch hẹn:", err);
        setError("Không lấy được thông tin lịch hẹn.");
      } finally {
        setLoading(false);
      }
    };

    fetchAppointment();
  }, [appointmentId]);

  if (loading) return <p className="text-center mt-10">⏳ Đang tải...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  const patientId = appointment?.patientId;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-green-50 to-white p-6">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
        <CheckCircle className="mx-auto text-green-500 w-16 h-16" />
        <h1 className="text-3xl font-bold mt-4 text-green-700">Thanh toán thành công!</h1>
        <p className="mt-2 text-gray-600">
          Mã lịch hẹn: <span className="font-medium">{appointmentId}</span>
        </p>
        <p className="mt-1 text-gray-600">
          Mã bệnh nhân: <span className="font-medium">{patientId || "Không có"}</span>
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <Link
            to={`/benh-nhan/${appointment.patient.id}`}
            className="py-3 px-6 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-lg shadow-md transition"
          >
            Xem chi tiết lịch hẹn
          </Link>
          <Link to="/" className="py-3 px-6 border border-gray-300 hover:bg-gray-100 rounded-lg font-medium transition">
            Về trang chủ
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
