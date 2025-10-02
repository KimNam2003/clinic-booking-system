import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createAdmin } from "../../services/api/admin.api";

const AddAdmin = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "admin",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await createAdmin(form);
      alert("Thêm admin thành công!");
      navigate("/admin/quan-ly-admin");
    } catch (err) {
      alert("Lỗi khi thêm admin: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 py-6">
      <h1 className="text-2xl font-bold mb-6">Thêm Admin</h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Nhập email admin"
            className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Mật khẩu</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Nhập mật khẩu"
            className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
        </div>

        <div className="flex space-x-2 pt-2">
          <button
            type="button"
            onClick={() => navigate("/admin/quan-ly-admin")}
            className="px-4 py-2 rounded-lg border text-gray-600 hover:bg-gray-100 text-sm"
          >
            Hủy
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 text-sm"
          >
            {loading ? "Đang lưu..." : "Thêm mới"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddAdmin;
