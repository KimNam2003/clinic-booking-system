import React, { useEffect, useState } from "react";
import { Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { deleteSpecialty, getSpecialties } from "../../services/api/specialties.api";
import { BASE_URL } from "../../constants/constant";

const AdminSpecialtyList = () => {
  const navigate = useNavigate();

  const [specialties, setSpecialties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({ searchTerm: "" });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const itemsPerPage = 10;

  const fetchSpecialtiesList = async (page = 1) => {
    try {
      setLoading(true);
      const res = await getSpecialties({ page, limit: itemsPerPage, name: filters.searchTerm || undefined });
      console.log(res.data.data);
      setSpecialties(res.data.data || []);
      setTotalRecords(res.data.total || 0);
      setCurrentPage(page);
    } catch (err) {
      console.error(err);
      setError("Không thể tải danh sách chuyên khoa");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSpecialtiesList(currentPage);
  }, [filters, currentPage]);

  const handleChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
    setCurrentPage(1);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa chuyên khoa này?")) return;
    try {
      await deleteSpecialty(id);
      fetchSpecialtiesList(currentPage);
    } catch (err) {
      console.error("Xóa thất bại", err);
      alert("Không thể xóa chuyên khoa");
    }
  };

  const startIndex = (currentPage - 1) * itemsPerPage + 1;
  const endIndex = Math.min(currentPage * itemsPerPage, totalRecords);
  const totalPages = Math.ceil(totalRecords / itemsPerPage);

  if (error) return <div className="text-red-600 text-center mt-20">{error}</div>;

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Quản lý chuyên khoa</h1>
        <button
          onClick={() => navigate("/admin/chuyen-khoa/tao-chuyen-khoa")}
          className="flex items-center space-x-1 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Thêm mới</span>
        </button>
      </div>

      {/* Filter & Search */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Tìm kiếm chuyên khoa..."
          value={filters.searchTerm}
          onChange={(e) => handleChange("searchTerm", e.target.value)}
          className="px-3 py-1 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto border rounded-lg">
        {loading && specialties.length === 0 ? (
          <div className="flex justify-center items-center py-10">Đang tải...</div>
        ) : (
          <table className="min-w-full bg-white">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700">Ảnh</th>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700">Tên chuyên khoa</th>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700">Mô tả</th>
                <th className="px-3 py-2 text-center text-sm font-medium text-gray-700">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {specialties.length > 0 ? (
                specialties.map((s) => (
                  <tr key={s.id} className="border-t hover:bg-gray-50">
                    <td className="px-3 py-2">
                      {s.imageUrl ? (
                        <img
                          src={`${BASE_URL}/${s.imageUrl}`}
                          alt={s.name}
                          className="w-16 h-16 object-cover rounded"
                        />
                      ) : (
                        <span className="text-gray-400">Chưa có</span>
                      )}
                    </td>
                    <td className="pl-3 py-2">{s.name}</td>
                    <td className="px-1 py-2 max-w-xs relative group">
                      <span className="truncate block">{s.description || "-"}</span>
                      <div className="absolute left-0 top-full z-10 hidden group-hover:block bg-gray-100 border p-2 rounded shadow-lg w-max max-w-xs">
                        {s.description || "-"}
                      </div>
                    </td>
                    <td className="px-3 py-2 text-center space-x-2">
                      <button
                        onClick={() => navigate(`/admin/chuyen-khoa/sua-chuyen-khoa/${s.id}`)}
                        className="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 text-sm"
                      >
                        Sửa
                      </button>
                      <button
                        onClick={() => handleDelete(s.id)}
                        className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                      >
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-center py-4 text-gray-500">
                    Không có chuyên khoa
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-4">
          <div className="text-l text-gray-600">
            {totalRecords > 0 ? `${startIndex}-${endIndex} / ${totalRecords}` : "0 / 0"}
          </div>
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
        </div>
      )}
    </div>
  );
};

export default AdminSpecialtyList;
