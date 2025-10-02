import React, { useEffect, useState } from "react";
import { Users, ChevronLeft, ChevronRight, Edit, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getAllPatients } from "../../services/api/patient.api";

const ManagePatientsPage = () => {
  const navigate = useNavigate();

  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const itemsPerPage = 10;

  // Hàm lấy danh sách bệnh nhân
  const fetchPatients = async (page = 1) => {
    setLoading(true);
    try {
      const res = await getAllPatients({
        page,
        limit: itemsPerPage,
        fullName: searchTerm || undefined,
      });
      console.log(res);
      setPatients(res.data || []);
      setTotalRecords(res.total || 0);
      setCurrentPage(page);
    } catch (err) {
      console.error("Lỗi tải danh sách bệnh nhân:", err);
      setError("Không thể tải danh sách bệnh nhân");
    } finally {
      setLoading(false);
    }
  };

  // Sự kiện xóa bệnh nhân
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa bệnh nhân này?")) return;
    try {
      await deletePatient(id);
      fetchPatients(currentPage);
    } catch (err) {
      console.error("Xóa thất bại", err);
      alert("Không thể xóa bệnh nhân");
    }
  };

  useEffect(() => {
    fetchPatients(currentPage);
  }, [currentPage]);

  useEffect(() => {
    setCurrentPage(1);
    fetchPatients(1);
  }, [searchTerm]);

  if (error) return <div className="text-red-600 text-center mt-20">{error}</div>;

  const totalPages = Math.ceil(totalRecords / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage + 1;
  const endIndex = Math.min(currentPage * itemsPerPage, totalRecords);

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold flex items-center">
          <Users className="w-5 h-5 mr-2" /> Quản lý bệnh nhân
        </h1>
      </div>
      {/* Search nhỏ gọn */}
      <div className="flex items-center mb-4 w-full max-w-sm">
        <input
          type="text"
          placeholder="Tìm kiếm..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-3 py-1 border rounded-l-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm flex-1"
        />
        <button
          onClick={() => fetchPatients(1)}
          className="px-3 py-1 bg-blue-500 text-white rounded-r-lg hover:bg-blue-600"
        >
          Tìm
        </button>
      </div>
      {/* Table */}
      <div className="overflow-x-auto border rounded-lg">
        {loading && patients.length === 0 ? (
          <div className="flex justify-center items-center py-10">
            <Users className="w-8 h-8 animate-spin text-blue-500" />
          </div>
        ) : (
          <table className="min-w-full bg-white">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700">Họ tên</th>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700">Email</th>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700">Điện thoại</th>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700">Ngày sinh</th>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700">Giới tính</th>
                <th className="px-3 py-2 text-center text-sm font-medium text-gray-700">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {patients.length > 0 ? (
                patients.map((p) => (
                  <tr key={p.id} className="border-t hover:bg-gray-50">
                    <td className="px-3 py-2">{p.fullName}</td>
                    <td className="px-3 py-2">{p.user?.email || "Chưa có"}</td>
                    <td className="px-3 py-2">{p.phone || "-"}</td>
                    <td className="px-3 py-2">{p.dateOfBirth ? new Date(p.dateOfBirth).toLocaleDateString() : "-"}</td>
                    <td className="px-3 py-2 capitalize">{p.gender || "-"}</td>
                    <td className="px-3 py-2 text-center">
                      <div className="flex justify-center space-x-1">
                        {/* Xem chi tiết / lịch sử */}
                        <button
                          onClick={() => navigate(`/admin/benh-nhan/${p.id}/lich-su-kham`)}
                          className="flex items-center justify-center px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                        >
                          Lịch sử khám
                        </button>
                        {/* Xóa */}
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="flex items-center justify-center px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                        >
                          Xóa
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center py-4 text-gray-500">
                    Không có bệnh nhân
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
    </div>
  );
};

export default ManagePatientsPage;
