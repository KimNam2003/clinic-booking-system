import React, { useEffect, useState } from "react";
import { Users, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { deleteAdmin, getAdmins } from "../../services/api/admin.api";

const AdminList = () => {
  const navigate = useNavigate();

  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({
    searchTerm: "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const itemsPerPage = 10;

  const fetchAdmins = async (page = 1) => {
    try {
      setLoading(true);
      const res = await getAdmins({
        page,
        limit: itemsPerPage,
        search: filters.searchTerm || undefined,
        role: "admin",
      });
      setAdmins(res.data || []);
      setTotalRecords(res.total || 0);
      setCurrentPage(page);
    } catch (err) {
      console.error(err);
      setError("Không thể tải danh sách admin");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdmins(currentPage);
  }, [filters, currentPage]);

  const startIndex = (currentPage - 1) * itemsPerPage + 1;
  const endIndex = Math.min(currentPage * itemsPerPage, totalRecords);
  const totalPages = Math.ceil(totalRecords / itemsPerPage);

  const handleChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
    setCurrentPage(1);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa admin này?")) return;
    try {
      await deleteAdmin(id);
      fetchAdmins(currentPage);
    } catch (err) {
      console.error("Xóa thất bại", err);
      alert("Không thể xóa admin");
    }
  };

  if (error) return <div className="text-red-600 text-center mt-20">{error}</div>;

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4 gap-2">
        <h1 className="text-2xl font-bold">Quản lý Admin</h1>
        <button
          onClick={() => navigate("/admin/quan-ly-admin/them-admin")}
          className="flex items-center justify-center space-x-1 px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Thêm mới</span>
        </button>
      </div>

      {/* Search */}
      <div className="flex flex-wrap gap-2 mb-4">
        <input
          type="text"
          placeholder="Tìm kiếm email..."
          value={filters.searchTerm}
          onChange={(e) => handleChange("searchTerm", e.target.value)}
          className="w-full sm:w-64 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto border rounded-lg">
        {loading && admins.length === 0 ? (
          <div className="flex justify-center items-center py-10">
            <Users className="w-8 h-8 animate-spin text-blue-500" />
          </div>
        ) : (
          <table className="min-w-full bg-white text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 text-left font-medium text-gray-700">Email</th>
                <th className="px-3 py-2 text-left font-medium text-gray-700">Quyền</th>
                <th className="px-3 py-2 text-left font-medium text-gray-700 hidden md:table-cell">Ngày tạo</th>
                <th className="px-3 py-2 text-center font-medium text-gray-700">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {admins.length > 0 ? (
                admins.map((admin) => (
                  <tr key={admin.id} className="border-t hover:bg-gray-50">
                    <td className="px-3 py-2">{admin.email}</td>
                    <td className="px-3 py-2 font-semibold">{admin.role}</td>
                    <td className="px-3 py-2 hidden md:table-cell">
                      {new Date(admin.createdAt).toLocaleString("vi-VN")}
                    </td>
                    <td className="px-3 py-2 text-center">
                      <div className="flex flex-col sm:flex-row gap-2 justify-center">
                        <button
                          onClick={() => navigate(`/admin/quan-ly-admin/sua-admin/${admin.id}`)}
                          className="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 text-sm"
                        >
                          Sửa
                        </button>
                        <button
                          onClick={() => handleDelete(admin.id)}
                          className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                        >
                          Xóa
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-center py-4 text-gray-500">
                    Không có admin
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row justify-between items-center mt-4 gap-2">
        <div className="text-sm text-gray-600">
          {totalRecords > 0 ? `${startIndex}-${endIndex} / ${totalRecords}` : "0 / 0"}
        </div>
        {totalPages > 1 && (
          <div className="flex items-center flex-wrap gap-1">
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
                className={`px-2 py-1 text-sm rounded border ${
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

export default AdminList;
