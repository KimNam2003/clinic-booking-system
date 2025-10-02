import { useState } from "react";
import { useAuth } from "../../context/useAuth";
import { useNavigate } from "react-router-dom";
import { updateUser } from "../../services/api/user.api";

export default function ChangePassword() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    newPass: "",
    confirmPass: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.newPass !== formData.confirmPass) {
      alert("Mật khẩu mới và xác nhận không khớp!");
      return;
    }

    setLoading(true);
    try {
      // Gửi newPass lên server
      await updateUser(user.sub, { newPassword: formData.newPass });
      alert("✅ Đổi mật khẩu thành công");
      navigate("/");
    } catch (err) {
      alert("❌ Lỗi: " + (err.response?.data?.message || err.message));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-md rounded-xl">
      <h2 className="text-2xl font-bold text-blue-700 mb-6">Đổi mật khẩu</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1">Mật khẩu mới</label>
          <input
            type="password"
            name="newPass"
            value={formData.newPass}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            required
          />
        </div>
        <div>
          <label className="block mb-1">Xác nhận mật khẩu mới</label>
          <input
            type="password"
            name="confirmPass"
            value={formData.confirmPass}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Đang xử lý..." : "Đổi mật khẩu"}
        </button>
      </form>
    </div>
  );
}
