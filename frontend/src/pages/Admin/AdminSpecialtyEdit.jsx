import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getSpecialties, updateSpecialty } from "../../services/api/specialties.api";
import { BASE_URL } from "../../constants/constant";

const AdminSpecialtyEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", description: "" });
  const [currentImage, setCurrentImage] = useState(""); // ảnh hiện tại
  const [newImage, setNewImage] = useState(null); // ảnh mới upload

  useEffect(() => {
    const fetchSpecialty = async () => {
      try {
        const res = await getSpecialties({ specialtyId: id });
        const data = res.data.data[0];
        if (data) {
          setForm({ name: data.name, description: data.description || "" });
          setCurrentImage(data.imageUrl || "");
        }
      } catch (err) {
        console.error(err);
        alert("Không thể tải chuyên khoa");
      }
    };
    fetchSpecialty();
  }, [id]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setNewImage(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("description", form.description);
      if (newImage) formData.append("image", newImage);

      await updateSpecialty(id, formData);
      alert("Cập nhật chuyên khoa thành công");
      navigate("/admin/chuyen-khoa");
    } catch (err) {
      console.error(err);
      alert("Không thể cập nhật chuyên khoa");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-6 py-8 max-w-2xl border rounded-lg bg-white">
      <h1 className="text-3xl font-bold mb-6">Chỉnh sửa chuyên khoa</h1>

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
          {currentImage && !newImage && (
            <div className="mb-2">
              <img src={`${BASE_URL}/${currentImage}`} alt={form.name} className="w-32 h-32 object-cover rounded" />
            </div>
          )}
          {newImage && (
            <div className="mb-2">
              <img src={URL.createObjectURL(newImage)} alt="Preview" className="w-32 h-32 object-cover rounded" />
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
            {loading ? "Đang lưu..." : "Cập nhật chuyên khoa"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminSpecialtyEdit;
