import React, { useEffect, useState } from "react";
import { Users, ChevronLeft, ChevronRight, Edit, Trash2, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { deleteService, getAllServices } from "../../services/api/services.api";
import { getSpecialties } from "../../services/api/specialties.api";

const ServiceList = () => {
  const navigate = useNavigate();

  const [services, setServices] = useState([]);
  const [specialties, setSpecialties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({
    searchTerm: "",
    specialtyId: "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const itemsPerPage = 10;

  const fetchServices = async (page = 1) => {
    try {
      setLoading(true);
      const res = await getAllServices({
        page,
        limit: itemsPerPage,
        name: filters.searchTerm || undefined,
        specialtyId: filters.specialtyId || undefined,
      });
      console.log(res);
      setServices(res.data.data || []);
      setTotalRecords(res.data.total || 0);
      setCurrentPage(page);
    } catch (err) {
      console.error(err);
      setError("Không thể tải danh sách dịch vụ");
    } finally {
      setLoading(false);
    }
  };

  const fetchSpecialties = async () => {
    try {
      const res = await getSpecialties();
      setSpecialties(res.data.data || []);
    } catch (err) {
      console.error("Lỗi khi tải chuyên khoa", err);
    }
  };

  useEffect(() => {
    fetchSpecialties();
  }, []);

  useEffect(() => {
    fetchServices(currentPage);
  }, [filters, currentPage]);

  const startIndex = (currentPage - 1) * itemsPerPage + 1;
  const endIndex = Math.min(currentPage * itemsPerPage, totalRecords);
  const totalPages = Math.ceil(totalRecords / itemsPerPage);

  const handleChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
    setCurrentPage(1);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa dịch vụ này?")) return;
    try {
      await deleteService(id);
      fetchServices(currentPage);
    } catch (err) {
      console.error("Xóa thất bại", err);
      alert("Không thể xóa dịch vụ");
    }
  };

  if (error) return <div className="text-red-600 text-center mt-20">{error}</div>;

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Quản lý dịch vụ</h1>
        <button
          onClick={() => navigate("/admin/dich-vu/tao-dich-vu")}
          className="flex items-center space-x-1 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Thêm mới</span>
        </button>
      </div>

      {/* Filter & search */}
      <div className="flex flex-wrap gap-2 mb-4">
        <input
          type="text"
          placeholder="Tìm kiếm dịch vụ..."
          value={filters.searchTerm}
          onChange={(e) => handleChange("searchTerm", e.target.value)}
          className="px-3 py-1 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
        />

        <select
          value={filters.specialtyId}
          onChange={(e) => handleChange("specialtyId", e.target.value)}
          className="px-2 py-1 border rounded text-sm"
        >
          <option value="">Tất cả chuyên khoa</option>
          {specialties.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border rounded-lg">
        {loading && services.length === 0 ? (
          <div className="flex justify-center items-center py-10">
            <Users className="w-8 h-8 animate-spin text-blue-500" />
          </div>
        ) : (
          <table className="min-w-full bg-white">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700">Tên dịch vụ</th>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700">Chuyên khoa</th>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700">Thời gian (phút)</th>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700">Giá</th>
                <th className="px-3 py-2 text-center text-sm font-medium text-gray-700">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {services.length > 0 ? (
                services.map((service) => (
                  <tr key={service.id} className="border-t hover:bg-gray-50">
                    <td className="px-3 py-2">{service.name}</td>
                    <td className="px-3 py-2">{service.specialty?.name || "Chưa phân khoa"}</td>
                    <td className="px-3 py-2">{service.duration_minutes} phút</td>
                    <td className="px-3 py-2 font-semibold">{service.price?.toLocaleString()} VND</td>
                    <td className="px-3 py-2 text-center space-x-2">
                      <button
                        onClick={() => navigate(`/admin/dich-vu/${service.id}`)}
                        className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
                      >
                        Xem chi tiết
                      </button>
                      <button
                        onClick={() => navigate(`/admin/dich-vu/sua-dich-vu/${service.id}`)}
                        className="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 text-sm"
                      >
                        Sửa
                      </button>
                      <button
                        onClick={() => handleDelete(service.id)}
                        className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                      >
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center py-4 text-gray-500">
                    Không có dịch vụ
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4">
        <div className="text-l text-gray-600">
          {totalRecords > 0 ? `${startIndex}-${endIndex} / ${totalRecords}` : "0 / 0"}
        </div>
        {totalPages > 1 && (
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1 border rounded disabled:opacity-50"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                className={`px-2 py-0.5 text-l rounded border ${
                  currentPage === pageNum ? "bg-blue-500 text-white" : "bg-white"
                }`}
              >
                {pageNum}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1 border rounded disabled:opacity-50"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ServiceList;
