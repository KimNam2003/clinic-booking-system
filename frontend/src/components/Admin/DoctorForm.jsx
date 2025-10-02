import React, { useState, useEffect } from "react";

const DoctorForm = ({ specialties, onClose, onSuccess, doctor }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    specialtyId: "",
    experienceYears: "",
    description: "",
    avatarUrl: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Nếu có doctor (chế độ sửa) thì fill form
  useEffect(() => {
    if (doctor) {
      setFormData({
        fullName: doctor.fullName || "",
        phone: doctor.phone || "",
        specialtyId: doctor.specialty?.id || "",
        experienceYears: doctor.experienceYears || "",
        description: doctor.description || "",
        avatarUrl: doctor.avatarUrl || "",
      });
    }
  }, [doctor]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      if (doctor) {
        // sửa
        await updateDoctor(doctor.id, formData);
      } else {
        // thêm mới
        await createDoctor(formData);
      }
      onSuccess();
    } catch (err) {
      console.error(err);
      setError("Không thể lưu bác sĩ");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-4">
      <h2 className="text-xl font-semibold">{doctor ? "Sửa bác sĩ" : "Thêm bác sĩ"}</h2>
      {error && <div className="text-red-500 text-sm">{error}</div>}

      <input
        type="text"
        name="fullName"
        value={formData.fullName}
        onChange={handleChange}
        placeholder="Họ tên"
        className="w-full border rounded px-3 py-2 text-sm"
        required
      />

      <input
        type="text"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        placeholder="Số điện thoại"
        className="w-full border rounded px-3 py-2 text-sm"
        required
      />

      <select
        name="specialtyId"
        value={formData.specialtyId}
        onChange={handleChange}
        className="w-full border rounded px-3 py-2 text-sm"
        required
      >
        <option value="">-- Chọn chuyên khoa --</option>
        {specialties.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
      </select>

      <input
        type="number"
        name="experienceYears"
        value={formData.experienceYears}
        onChange={handleChange}
        placeholder="Số năm kinh nghiệm"
        className="w-full border rounded px-3 py-2 text-sm"
      />

      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Mô tả"
        rows={3}
        className="w-full border rounded px-3 py-2 text-sm"
      />

      <input
        type="text"
        name="avatarUrl"
        value={formData.avatarUrl}
        onChange={handleChange}
        placeholder="Link ảnh đại diện (tùy chọn)"
        className="w-full border rounded px-3 py-2 text-sm"
      />

      <div className="flex justify-end space-x-2">
        <button type="button" onClick={onClose} className="px-4 py-2 border rounded text-sm">
          Hủy
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm disabled:opacity-50"
        >
          {loading ? "Đang lưu..." : "Lưu"}
        </button>
      </div>
    </form>
  );
};

export default DoctorForm;
