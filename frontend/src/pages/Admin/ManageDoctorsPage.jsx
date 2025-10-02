import React, { useEffect, useState } from "react";
import { Users, ChevronLeft, ChevronRight, Edit, Trash2, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom"; // <-- thêm import
import { deleteMyDoctorAccount, getAllDoctors } from "../../services/api/doctor.api";
import { BASE_URL } from "../../constants/constant";
import { getSpecialties } from "../../services/api/specialties.api";

const DoctorList = () => {
  const navigate = useNavigate();

  const [doctors, setDoctors] = useState([]);
  const [specialties, setSpecialties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({
    searchTerm: "",
    specialtyId: "",
    experienceYears: "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const itemsPerPage = 10;

  const fetchDoctors = async (page = 1) => {
    try {
      setLoading(true);
      const res = await getAllDoctors({
        page,
        limit: itemsPerPage,
        keyword: filters.searchTerm || undefined,
        specialtyId: filters.specialtyId || undefined,
        experienceYears: filters.experienceYears || undefined,
      });
      setDoctors(res.data || []);
      setTotalRecords(res.total || 0);
      setCurrentPage(page);
    } catch (err) {
      console.error(err);
      setError("Không thể tải danh sách bác sĩ");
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
    fetchDoctors(currentPage);
  }, [filters, currentPage]);

  if (error) return <div className="text-red-600 text-center mt-20">{error}</div>;

  const startIndex = (currentPage - 1) * itemsPerPage + 1;
  const endIndex = Math.min(currentPage * itemsPerPage, totalRecords);
  const totalPages = Math.ceil(totalRecords / itemsPerPage);

  const handleChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
    setCurrentPage(1);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa bác sĩ này?")) return;
    try {
      await deleteMyDoctorAccount(id);
      fetchDoctors(currentPage);
    } catch (err) {
      console.error("Xóa thất bại", err);
      alert("Không thể xóa bác sĩ");
    }
  };

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Quản lý bác sĩ</h1>
        <button
          onClick={() => navigate("/admin/bac-si/tao-bac-si")}
          className="flex items-center space-x-1 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Thêm mới</span>
        </button>
      </div>

      {/* Filter & search */}
      <div className="flex flex-wrap gap-2 mb-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Tìm kiếm..."
            value={filters.searchTerm}
            onChange={(e) => handleChange("searchTerm", e.target.value)}
            className="px-3 py-1 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm pr-8"
          />
          {loading && doctors.length === 0 && (
            <Users className="w-4 h-4 animate-spin text-blue-500 absolute right-2 top-1/2 -translate-y-1/2" />
          )}
        </div>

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

        <input
          type="number"
          placeholder="Kinh nghiệm ≥"
          value={filters.experienceYears}
          onChange={(e) => handleChange("experienceYears", e.target.value)}
          className="px-2 py-1 border rounded text-sm w-24"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto border rounded-lg">
        {loading && doctors.length === 0 ? (
          <div className="flex justify-center items-center py-10">
            <Users className="w-8 h-8 animate-spin text-blue-500" />
          </div>
        ) : (
          <table className="min-w-full bg-white">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700">Avatar</th>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700">Họ tên</th>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700">Chuyên khoa</th>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700">Kinh nghiệm</th>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700">Điện thoại</th>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700">Mô tả</th>
                <th className="px-3 py-2 text-center text-sm font-medium text-gray-700">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {doctors.length > 0 ? (
                doctors.map((doc) => (
                  <tr key={doc.id} className="border-t hover:bg-gray-50">
                    <td className="px-3 py-2">
                      <img
                        src={
                          doc.avatarUrl
                            ? `${BASE_URL}${doc.avatarUrl}`
                            : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                doc.fullName
                              )}&background=random&size=48`
                        }
                        alt={doc.fullName}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    </td>
                    <td className="px-3 py-2">{doc.fullName}</td>
                    <td className="px-3 py-2">{doc.specialty?.name || "Chưa phân khoa"}</td>
                    <td className="px-3 py-2">{doc.experienceYears || 0} năm</td>
                    <td className="px-3 py-2">{doc.phone}</td>
                    <td className="px-3 py-2 line-clamp-2">{doc.description}</td>
                    <td className="px-3 py-2 text-center space-x-2">
                      <button
                        onClick={() => navigate(`/admin/sua-bac-si/${doc.id}`)}
                        className="p-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(doc.id)}
                        className="p-1 bg-red-500 text-white rounded hover:bg-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="text-center py-4 text-gray-500">
                    Không có bác sĩ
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

export default DoctorList;
