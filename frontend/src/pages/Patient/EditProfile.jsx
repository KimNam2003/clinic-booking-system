import { useEffect, useState } from "react";
import { FaUser, FaPhoneAlt, FaBirthdayCake, FaVenusMars } from "react-icons/fa";
import { useAuth } from "../../context/useAuth";
import { getPatientById, updatePatient } from "../../services/api/patient.api";
import { useNavigate } from "react-router-dom";

export default function EditProfile() {
  const { user } = useAuth();
  const navigate = useNavigate(); // <-- useNavigate hook
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
  });

  useEffect(() => {
    const fetchPatient = async () => {
      if (!user) return;
      try {
        const data = await getPatientById(user.roleId);
        setPatient(data);
        setFormData({
          fullName: data.fullName || "",
          phone: data.phone || "",
          dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth).toISOString().split("T")[0] : "",
          gender: data.gender || "",
        });
      } catch (err) {
        setError("Không thể lấy thông tin cá nhân.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPatient();
  }, [user]);

  if (loading) return <div className="text-center mt-20 text-gray-500">Đang tải thông tin...</div>;
  if (error) return <div className="text-center mt-20 text-red-500">{error}</div>;
  if (!patient) return <div className="text-center mt-20 text-gray-500">Không tìm thấy thông tin cá nhân</div>;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      // Lọc ra chỉ những trường có giá trị
      const dataToUpdate = {};
      Object.keys(formData).forEach((key) => {
        if (formData[key] !== "") {
          dataToUpdate[key] = formData[key];
        }
      });

      await updatePatient(patient.id, dataToUpdate);
      alert("✅ Cập nhật thông tin thành công");
      navigate("/thong-tin-ca-nhan"); // <-- chuyển hướng đúng cách
    } catch (err) {
      alert("❌ Lỗi khi cập nhật thông tin");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 space-y-6">
      <h2 className="text-2xl font-bold mb-4 text-blue-700 flex items-center gap-3">
        <FaUser /> Chỉnh sửa thông tin cá nhân
      </h2>

      <div className="bg-white shadow-md rounded-xl p-4 border border-gray-200 space-y-4">
        {/* Họ và tên */}
        <div className="flex flex-col">
          <label className="text-gray-500 font-medium flex items-center gap-2">
            <FaUser className="text-blue-500" /> Họ và tên
          </label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className="mt-1 p-2 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        {/* Số điện thoại */}
        <div className="flex flex-col">
          <label className="text-gray-500 font-medium flex items-center gap-2">
            <FaPhoneAlt className="text-green-500" /> Số điện thoại
          </label>
          <input
            type="number"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="mt-1 p-2 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        {/* Ngày sinh */}
        <div className="flex flex-col">
          <label className="text-gray-500 font-medium flex items-center gap-2">
            <FaBirthdayCake className="text-pink-500" /> Ngày sinh
          </label>
          <input
            type="date"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleChange}
            className="mt-1 p-2 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        {/* Giới tính */}
        <div className="flex flex-col">
          <label className="text-gray-500 font-medium flex items-center gap-2">
            <FaVenusMars className="text-purple-500" /> Giới tính
          </label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="mt-1 p-2 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            <option value="">Chưa cập nhật</option>
            <option value="male">Nam</option>
            <option value="female">Nữ</option>
            <option value="other">Khác</option>
          </select>
        </div>

        {/* Nút lưu */}
        <div className="flex justify-center mt-4">
          <button
            onClick={handleSave}
            disabled={saving}
            className={`px-6 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition ${
              saving ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {saving ? "Đang lưu..." : "Cập nhật"}
          </button>
        </div>
      </div>
    </div>
  );
}
