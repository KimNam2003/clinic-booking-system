import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createSpecialty } from "../../services/api/specialties.api";

const AdminSpecialtyCreate = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", description: "" });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return alert("Tên chuyên khoa không được để trống");

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("description", form.description);
    if (image) formData.append("image", image);

    try {
      setLoading(true);
      await createSpecialty(formData);
      alert("Thêm chuyên khoa thành công!");
      navigate("/admin/chuyen-khoa");
    } catch (err) {
      console.error(err);
      alert("Thêm chuyên khoa thất bại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-6 py-8 max-w-2xl mx-auto bg-white border rounded-lg shadow">
      <h1 className="text-3xl font-bold mb-6">Thêm chuyên khoa mới</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-semibold mb-1">
            Tên chuyên khoa <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Mô tả</label>
          <textarea
            value={form.description}
            onChange={(e) => handleChange("description", e.target.value)}
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows={4}
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Ảnh chuyên khoa</label>
          {image && (
            <div className="mb-2">
              <img src={URL.createObjectURL(image)} alt="Preview" className="w-32 h-32 object-cover rounded" />
            </div>
          )}
          <input type="file" accept="image/*" onChange={handleImageChange} />
        </div>

        <div className="flex justify-between mt-6">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-6 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            ← Quay lại
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            {loading ? "Đang lưu..." : "Thêm mới"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminSpecialtyCreate;
