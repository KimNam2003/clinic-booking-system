import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getSpecialties } from "../../services/api/specialties.api";
import { getServiceById, updateService } from "../../services/api/services.api";

const AdminServiceEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [specialties, setSpecialties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    specialtyId: "",
    duration_minutes: "",
    price: "",
    target_patient: "",
    benefit: "",
    preparation: "",
    notes: "",
  });

  // Lấy danh sách chuyên khoa
  useEffect(() => {
    const fetchSpecialties = async () => {
      try {
        const res = await getSpecialties();
        setSpecialties(res.data.data || []);
      } catch (err) {
        console.error("Không thể tải chuyên khoa", err);
      }
    };
    fetchSpecialties();
  }, []);

  // Lấy dữ liệu dịch vụ theo id
  useEffect(() => {
    const fetchService = async () => {
      setLoading(true);
      try {
        const res = await getServiceById(id);
        const svc = res.data.data[0];
        if (svc) {
          setForm({
            name: svc.name || "",
            specialtyId: svc.specialty?.id || "",
            duration_minutes: svc.duration_minutes || "",
            price: svc.price || "",
            target_patient: svc.target_patient || "",
            benefit: svc.benefit || "",
            preparation: svc.preparation || "",
            notes: svc.notes || "",
          });
        }
      } catch (err) {
        console.error("Không thể tải dịch vụ", err);
        alert("Không tìm thấy dịch vụ");
        navigate(-1);
      } finally {
        setLoading(false);
      }
    };
    fetchService();
  }, [id, navigate]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateService(id, form);
      alert("Cập nhật dịch vụ thành công");
      navigate("/admin/dich-vu");
    } catch (err) {
      console.error(err);
      alert("Không thể cập nhật dịch vụ");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg px-6 py-8 max-w-2xl">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Chỉnh sửa dịch vụ</h1>

      {loading ? (
        <div className="text-center text-gray-500">Đang tải dữ liệu...</div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block font-semibold mb-1">
              Tên dịch vụ <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Chuyên khoa</label>
            <select
              value={form.specialtyId}
              onChange={(e) => handleChange("specialtyId", e.target.value)}
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Chọn chuyên khoa</option>
              {specialties.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-1">
                Thời gian (phút) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                value={form.duration_minutes}
                onChange={(e) => handleChange("duration_minutes", e.target.value)}
                className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">
                Giá (VND) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                value={form.price}
                onChange={(e) => handleChange("price", e.target.value)}
                className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold mb-1">Đối tượng</label>
            <input
              type="text"
              value={form.target_patient}
              onChange={(e) => handleChange("target_patient", e.target.value)}
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Lợi ích</label>
            <textarea
              value={form.benefit}
              onChange={(e) => handleChange("benefit", e.target.value)}
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Chuẩn bị</label>
            <textarea
              value={form.preparation}
              onChange={(e) => handleChange("preparation", e.target.value)}
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Ghi chú</label>
            <textarea
              value={form.notes}
              onChange={(e) => handleChange("notes", e.target.value)}
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="flex justify-between mt-6">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="px-6 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
              >
                ← Quay lại
              </button>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
            >
              {loading ? "Đang lưu..." : "Lưu thay đổi"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default AdminServiceEdit;
