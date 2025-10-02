import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Users } from "lucide-react";
import { getServiceById } from "../../services/api/services.api";

const AdminServiceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchService = async () => {
    try {
      setLoading(true);
      const res = await getServiceById(id);
      setService(res.data.data[0]); // giả sử API trả về mảng trong data.data
    } catch (err) {
      console.error(err);
      setError("Không thể tải chi tiết dịch vụ");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchService();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <Users className="w-10 h-10 animate-spin text-blue-500" />
      </div>
    );
  }

  if (error) {
    return <div className="text-red-600 text-center mt-20">{error}</div>;
  }

  if (!service) {
    return <div className="text-center mt-20 text-gray-500">Không tìm thấy dịch vụ</div>;
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-center text-3xl font-bold text-gray-800 mb-6 border-b pb-2">Chi tiết dịch vụ</h1>

      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600 mb-4">{service.name}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <p>
              <span className="font-semibold">Chuyên khoa:</span> {service.specialty?.name || "Chưa phân khoa"}
            </p>
            <p>
              <span className="font-semibold">Thời gian:</span> {service.duration_minutes} phút
            </p>
            <p>
              <span className="font-semibold">Giá:</span>{" "}
              <span className="text-green-600 font-semibold">{service.price?.toLocaleString()} VND</span>
            </p>
          </div>

          <div className="space-y-2">
            <p>
              <span className="font-semibold">Đối tượng:</span> {service.target_patient || "Không có"}
            </p>
            <p>
              <span className="font-semibold">Lợi ích:</span> {service.benefit || "Không có"}
            </p>
            <p>
              <span className="font-semibold">Chuẩn bị:</span> {service.preparation || "Không có"}
            </p>
            <p>
              <span className="font-semibold">Ghi chú:</span> {service.notes || "Không có"}
            </p>
          </div>
        </div>
      </div>

      <div>
        <button
          onClick={() => navigate(-1)}
          className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-6 rounded"
        >
          Quay lại
        </button>
      </div>
    </div>
  );
};

export default AdminServiceDetail;
