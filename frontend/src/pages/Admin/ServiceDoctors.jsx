import { useEffect, useState } from "react";
import { Plus, Trash2, Save } from "lucide-react";
import { addDoctorToService, getAllServices } from "../../services/api/services.api";
import { getAllDoctors, getDoctorsByServiceId } from "../../services/api/doctor.api";

export default function ServiceDoctors() {
  const [services, setServices] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [selectedService, setSelectedService] = useState(null);

  const [assignedDoctors, setAssignedDoctors] = useState([]);
  const [unassignedDoctors, setUnassignedDoctors] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load dịch vụ và tất cả bác sĩ
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [serviceRes, doctorRes] = await Promise.all([
          getAllServices({ page: 1, limit: 100 }),
          getAllDoctors({ page: 1, limit: 100 }),
        ]);
        setServices(serviceRes.data.data || []);
        setDoctors(doctorRes.data || []);
      } catch (err) {
        console.error("Lỗi khi load dữ liệu:", err);
      }
    };
    fetchData();
  }, []);

  // Load bác sĩ đã gán và bác sĩ chưa gán theo chuyên khoa
  useEffect(() => {
    if (!selectedService) return;

    getDoctorsByServiceId(selectedService.id)
      .then((res) => {
        const assigned = res.data.data || [];
        setAssignedDoctors(assigned);

        const unassigned = doctors
          .filter((d) => d.specialty?.id === selectedService.specialty?.id)
          .filter((d) => !assigned.some((a) => a.id === d.id));
        setUnassignedDoctors(unassigned);
      })
      .catch((err) => console.error("Lỗi khi load bác sĩ:", err));
  }, [selectedService, doctors]);

  // Chuyển bác sĩ sang bên Assigned
  const handleAddDoctor = (doctor) => {
    setAssignedDoctors((prev) => [...prev, doctor]);
    setUnassignedDoctors((prev) => prev.filter((d) => d.id !== doctor.id));
  };

  // Chuyển bác sĩ sang bên Unassigned
  const handleRemoveDoctor = (doctor) => {
    setUnassignedDoctors((prev) => [...prev, doctor]);
    setAssignedDoctors((prev) => prev.filter((d) => d.id !== doctor.id));
  };

  // Lưu thay đổi (gửi doctorIds: number[])
  const handleSave = async () => {
    if (!selectedService) return;
    setLoading(true);
    try {
      const doctorIds = assignedDoctors.map((d) => d.id);
      await addDoctorToService(selectedService.id, doctorIds);
      alert("Cập nhật thành công!");
    } catch (err) {
      console.error("Lỗi khi lưu:", err);
      alert("Có lỗi xảy ra khi lưu.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Quản lý Bác sĩ theo Dịch vụ</h1>

      {/* Chọn dịch vụ */}
      <div className="mb-6">
        <label className="block text-gray-700 font-medium mb-2">Chọn dịch vụ:</label>
        <select
          onChange={(e) => {
            const service = services.find((s) => s.id === parseInt(e.target.value));
            setSelectedService(service);
          }}
          className="w-full md:w-80 border rounded-lg px-4 py-2 shadow-sm focus:ring-2 focus:ring-blue-400"
        >
          <option value="">-- Chọn dịch vụ --</option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} &lt;{s.specialty?.name}&gt;
            </option>
          ))}
        </select>
      </div>

      {selectedService && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Bác sĩ đã gán */}
          <div className="bg-white p-4 rounded-xl shadow-md">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Bác sĩ đã gán</h2>
            {assignedDoctors.length > 0 ? (
              <ul className="space-y-2 max-h-[400px] overflow-y-auto">
                {assignedDoctors.map((d) => (
                  <li key={d.id} className="flex justify-between items-center border rounded p-2 hover:bg-gray-50">
                    <span>{d.fullName}</span>
                    <button
                      onClick={() => handleRemoveDoctor(d)}
                      className="px-3 py-1 text-sm bg-red-100 text-red-600 rounded-md hover:bg-red-200 flex items-center gap-1"
                    >
                      <Trash2 size={16} /> Xóa
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500">Chưa có bác sĩ nào.</p>
            )}
          </div>

          {/* Bác sĩ chưa gán */}
          <div className="bg-white p-4 rounded-xl shadow-md">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Bác sĩ chưa gán</h2>
            {unassignedDoctors.length > 0 ? (
              <ul className="space-y-2 max-h-[400px] overflow-y-auto">
                {unassignedDoctors.map((d) => (
                  <li key={d.id} className="flex justify-between items-center border rounded p-2 hover:bg-gray-50">
                    <span>{d.fullName}</span>
                    <button
                      onClick={() => handleAddDoctor(d)}
                      className="px-3 py-1 text-sm bg-blue-100 text-blue-600 rounded-md hover:bg-blue-200 flex items-center gap-1"
                    >
                      <Plus size={16} /> Thêm
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500">Không có bác sĩ nào cùng chuyên khoa.</p>
            )}
          </div>
        </div>
      )}

      {/* Lưu thay đổi */}
      {selectedService && (
        <div className="mt-6 text-right">
          <button
            onClick={handleSave}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2 hover:bg-blue-700 disabled:opacity-50"
          >
            <Save size={18} />
            {loading ? "Đang lưu..." : "Lưu thay đổi"}
          </button>
        </div>
      )}
    </div>
  );
}
