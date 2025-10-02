import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getSpecialties } from "../../services/api/specialties.api";
import { signUpUser } from "../../services/api/authService";
import { getDoctorById, updateDoctorById } from "../../services/api/doctor.api";
import { updateUser } from "../../services/api/user.api";

export default function DoctorFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [specialties, setSpecialties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [avatarFile, setAvatarFile] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [userId, setUserId] = useState(null); // lưu userId để update tài khoản

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: "",
    phone: "",
    experienceYears: "",
    description: "",
    specialtyId: "",
    avatarUrl: "",
  });

  // load specialties
  useEffect(() => {
    (async () => {
      try {
        const specialtyRes = await getSpecialties();
        setSpecialties(specialtyRes.data.data || []);
      } catch (err) {
        alert("❌ Lỗi tải chuyên khoa: " + err.message);
      }
    })();
  }, []);

  // load doctor nếu đang edit
  useEffect(() => {
    if (id) {
      setIsEdit(true);
      (async () => {
        try {
          const res = await getDoctorById(id);
          const d = res.data;
          console.log("Doctor detail:", d);

          setUserId(d.userId); // lấy userId để update account

          setFormData({
            email: d.user?.email || "",
            password: "",
            fullName: d.fullName || "",
            phone: d.phone || "",
            experienceYears: d.experienceYears?.toString() || "",
            description: d.description || "",
            specialtyId: d.specialtyId?.toString() || "",
            avatarUrl: d.avatarUrl || "",
          });
        } catch (err) {
          alert("❌ Lỗi tải thông tin bác sĩ: " + err.message);
        }
      })();
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatarFile(file);
      setFormData((prev) => ({
        ...prev,
        avatarUrl: URL.createObjectURL(file),
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isEdit) {
        // --- API update doctor ---
        const doctorPayload = new FormData();
        doctorPayload.append("fullName", formData.fullName);
        doctorPayload.append("phone", formData.phone || "");
        doctorPayload.append("specialtyId", formData.specialtyId);
        doctorPayload.append("experienceYears", formData.experienceYears || 0);
        doctorPayload.append("description", formData.description || "");
        if (avatarFile) {
          doctorPayload.append("avatar", avatarFile);
        }
        await updateDoctorById(id, doctorPayload);

        // --- API update user (email, password) ---
        const userPayload = {};
        if (formData.email) userPayload.email = formData.email;
        if (formData.password) userPayload.newPassword = formData.password;
        if (Object.keys(userPayload).length > 0) {
          await updateUser(userId, userPayload);
        }

        alert("✅ Cập nhật bác sĩ thành công!");
      } else {
        // --- API create doctor (sign up user) ---
        const formPayload = new FormData();
        formPayload.append("email", formData.email);
        formPayload.append("password", formData.password);
        formPayload.append("role", "doctor");

        const profile = {
          fullName: formData.fullName,
          phone: formData.phone || undefined,
          specialtyId: Number(formData.specialtyId),
          experienceYears: Number(formData.experienceYears) || 0,
          description: formData.description || undefined,
        };
        formPayload.append("profile", JSON.stringify(profile));

        if (avatarFile) {
          formPayload.append("avatar", avatarFile);
        }

        await signUpUser(formPayload);
        alert("✅ Tạo bác sĩ thành công!");
      }

      navigate("/admin/bac-si");
    } catch (err) {
      const backendMessage = Array.isArray(err.response?.data?.message)
        ? err.response.data.message.join(", ")
        : err.response?.data?.message || err.message || "Lỗi không xác định";

      alert(`❌ ${isEdit ? "Cập nhật" : "Tạo"} bác sĩ thất bại: ${backendMessage}`);
      console.error(err.response?.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center p-6">
      <div className="max-w-xl w-full bg-white shadow-md rounded-xl p-6">
        <h1 className="text-2xl font-bold mb-6">{isEdit ? "✏️ Sửa bác sĩ" : "➕ Thêm bác sĩ mới"}</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block font-semibold mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border p-2 rounded-lg"
              required
            />
          </div>

          {/* Mật khẩu (tạo mới thì bắt buộc, sửa thì không bắt buộc) */}
          <div>
            <label className="block font-semibold mb-1">Mật khẩu {isEdit ? "(để trống nếu không đổi)" : ""}</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border p-2 rounded-lg"
              required={!isEdit}
            />
          </div>

          {/* Họ tên */}
          <div>
            <label className="block font-semibold mb-1">Họ và tên</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full border p-2 rounded-lg"
              required
            />
          </div>

          {/* Số điện thoại */}
          <div>
            <label className="block font-semibold mb-1">Số điện thoại</label>
            <input
              type="number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border p-2 rounded-lg"
            />
          </div>

          {/* Kinh nghiệm */}
          <div>
            <label className="block font-semibold mb-1">Kinh nghiệm (năm)</label>
            <input
              type="number"
              name="experienceYears"
              value={formData.experienceYears}
              onChange={handleChange}
              className="w-full border p-2 rounded-lg"
            />
          </div>

          {/* Mô tả */}
          <div>
            <label className="block font-semibold mb-1">Mô tả</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full border p-2 rounded-lg"
              rows="4"
            ></textarea>
          </div>

          {/* Chuyên khoa */}
          <div>
            <label className="block font-semibold mb-1">Chuyên khoa</label>
            <select
              name="specialtyId"
              value={formData.specialtyId}
              onChange={handleChange}
              className="w-full border p-2 rounded-lg"
              required
            >
              <option value="">-- Chọn chuyên khoa --</option>
              {specialties.map((sp) => (
                <option key={sp.id} value={sp.id}>
                  {sp.name}
                </option>
              ))}
            </select>
          </div>

          {/* Avatar */}
          <div>
            <label className="block font-semibold mb-1">Ảnh đại diện</label>
            {formData.avatarUrl && (
              <img src={formData.avatarUrl} alt="Preview" className="w-20 h-20 object-cover rounded-full mb-2 border" />
            )}
            <input type="file" accept="image/*" onChange={handleFileChange} className="w-full" />
          </div>

          {/* Nút hành động */}
          <div className="pt-4 flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => navigate("/admin/doctors")}
              className="px-5 py-2 border rounded-lg text-gray-600 hover:bg-gray-100"
            >
              ❌ Hủy
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg disabled:opacity-50"
            >
              {loading ? "⏳ Đang lưu..." : isEdit ? "💾 Cập nhật" : "💾 Lưu"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
