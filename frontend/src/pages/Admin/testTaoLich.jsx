import React, { useEffect, useState } from "react";
import { Loader2, CalendarDays, PlusCircle } from "lucide-react";
import DateDropdown from "../../utils/formatDate";
import { getAllDoctors, getDoctorById } from "../../services/api/doctor.api";
import { getServicesByDoctorId } from "../../services/api/services.api";
import { generateSlots, getSlotsByDate, updateSlotIsActive } from "../../services/api/appointmentSlot.api";
import { getWeekDayByDate } from "../../utils/getDay";
import { BASE_URL } from "../../constants/constant";

export default function DoctorSchedule1() {
  const [allDoctors, setAllDoctors] = useState([]);
  const [selectedDoctorId, setSelectedDoctorId] = useState(null);

  const [schedules, setSchedules] = useState([]);
  const [services, setServices] = useState([]);
  const [slotsByScheduleService, setSlotsByScheduleService] = useState({});
  const [selectedServiceId, setSelectedServiceId] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [selectedServices, setSelectedServices] = useState([]);
  const [scheduleIds, setScheduleIds] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load tất cả bác sĩ cho dropdown
  useEffect(() => {
    getAllDoctors({ page: 1, limit: 100 })
      .then((res) => setAllDoctors(res.data || []))
      .catch(console.error);
  }, []);

  // Khi chọn bác sĩ, load schedules & services
  useEffect(() => {
    if (!selectedDoctorId) return;

    setLoading(true);
    getDoctorById(selectedDoctorId)
      .then((res) => {
        const schedulesData = Array.isArray(res.data?.schedules) ? res.data.schedules : [];
        setSchedules(schedulesData);
      })
      .catch(console.error);

    getServicesByDoctorId(selectedDoctorId)
      .then((res) => {
        const data = res.data.data || [];
        console.log(data); // lấy mảng dịch vụ
        setServices(data);
        if (data.length > 0) setSelectedServiceId(data[0].id);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [selectedDoctorId]);

  // Lọc scheduleId theo ngày
  useEffect(() => {
    if (!schedules.length) return;
    const ids = schedules.filter((s) => s.weekday === getWeekDayByDate(selectedDate)).map((s) => s.id);
    if (ids.length === 0) {
      alert("Bác sĩ không có lịch khám ngày hôm nay");
    }
    setScheduleIds(ids);
  }, [schedules, selectedDate]);

  // Lấy slots
  useEffect(() => {
    if (!schedules.length || !selectedServiceId || !selectedDate) return;

    const fetchSlots = async () => {
      setLoading(true);
      const promises = schedules.map((schedule) =>
        getSlotsByDate(schedule.id, selectedServiceId, selectedDate)
          .then((res) => ({ scheduleId: schedule.id, data: res.data }))
          .catch(() => ({ scheduleId: schedule.id, data: [] }))
      );
      const results = await Promise.all(promises);
      const newSlots = {};
      results.forEach((r) => {
        newSlots[r.scheduleId] = { [selectedServiceId]: r.data };
      });
      setSlotsByScheduleService(newSlots);
      setLoading(false);
    };

    fetchSlots();
  }, [schedules, selectedServiceId, selectedDate]);

  const slots = selectedServiceId
    ? schedules.flatMap((s) => slotsByScheduleService[s.id]?.[selectedServiceId] || [])
    : [];

  // Admin xem tất cả slots
  const slotsToDisplay = slots;

  // Toggle slot active/inactive
  const toggleSlotStatus = async (slot) => {
    try {
      const updatedSlot = await updateSlotIsActive(slot.id, !slot.isActive);
      setSlotsByScheduleService((prev) => {
        const newState = { ...prev };
        for (const scheduleId in newState) {
          for (const serviceId in newState[scheduleId]) {
            newState[scheduleId][serviceId] = newState[scheduleId][serviceId].map((s) =>
              s.id === slot.id ? { ...s, isActive: updatedSlot.isActive } : s
            );
          }
        }
        return newState;
      });
    } catch (err) {
      console.error(err);
      alert("Cập nhật trạng thái slot thất bại!");
    }
  };

  // Tạo slot mới
  const handCreateSlots = async () => {
    if (!selectedServices.length) {
      alert("Vui lòng chọn ít nhất một dịch vụ!");
      return;
    }
    if (!selectedDoctorId) {
      alert("Vui lòng chọn bác sĩ!");
      return;
    }
    if (!selectedDate || isNaN(new Date(selectedDate).getTime())) {
      alert("Vui lòng chọn ngày khám hợp lệ!");
      return;
    }

    setLoading(true);
    try {
      await generateSlots(scheduleIds, selectedServices, selectedDate);
      alert("Tạo slot thành công!");

      // 🔹 Lấy lại slots mới sau khi tạo
      const promises = scheduleIds.map((scheduleId) =>
        getSlotsByDate(scheduleId, selectedServiceId, selectedDate)
          .then((res) => ({ scheduleId, data: res.data }))
          .catch(() => ({ scheduleId, data: [] }))
      );

      const results = await Promise.all(promises);
      const newSlots = { ...slotsByScheduleService };
      results.forEach((r) => {
        if (!newSlots[r.scheduleId]) newSlots[r.scheduleId] = {};
        newSlots[r.scheduleId][selectedServiceId] = r.data;
      });
      setSlotsByScheduleService(newSlots);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Có lỗi khi tạo slot!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        <div className="flex items-center gap-3">
          <CalendarDays className="w-7 h-7 text-blue-600" />
          <h1 className="text-2xl font-bold text-gray-800">Quản lý lịch khám bác sĩ</h1>
        </div>

        {/* Controls */}
        <div className="bg-white p-5 rounded-2xl shadow-md space-y-6">
          {/* Chọn bác sĩ */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-700">Chọn bác sĩ</label>
            <select
              value={selectedDoctorId || " "}
              onChange={(e) => setSelectedDoctorId(parseInt(e.target.value))}
              className="border px-3 py-2 rounded-lg w-full md:w-80"
            >
              <option value="">-- Chọn bác sĩ --</option>
              {allDoctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.fullName} ({d.specialty?.name})
                </option>
              ))}
            </select>

            {/* Thông tin bác sĩ */}
            {selectedDoctorId && (
              <div className="flex items-center gap-3 mt-3 bg-gray-50 p-3 rounded-lg shadow-sm">
                <img
                  src={
                    allDoctors.find((d) => d.id === selectedDoctorId)?.avatarUrl
                      ? `${BASE_URL}${allDoctors.find((d) => d.id === selectedDoctorId)?.avatarUrl}`
                      : "/default-avatar.png"
                  }
                  alt="Avatar bác sĩ"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    {allDoctors.find((d) => d.id === selectedDoctorId)?.fullName}
                  </p>
                  <p className="text-xs text-gray-500">
                    {allDoctors.find((d) => d.id === selectedDoctorId)?.specialty?.name}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Chọn ngày & dịch vụ */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Bên trái: Chọn ngày */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <CalendarDays className="w-4 h-4 text-blue-600" />
                Chọn ngày khám
              </label>
              <DateDropdown selectedDate={selectedDate} onChange={setSelectedDate} />
            </div>

            {/* Bên phải: Dịch vụ + Tạo slot */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-gray-700">Dịch vụ áp dụng</label>
              <div className="flex flex-col gap-2 max-h-40 overflow-y-auto pr-1">
                {services.map((service) => (
                  <label
                    key={service.id}
                    className="flex items-center gap-2 px-3 py-2 border rounded-lg hover:bg-gray-50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      value={service.id}
                      checked={selectedServices.includes(service.id)}
                      onChange={(e) => {
                        const id = service.id;
                        if (e.target.checked) setSelectedServices((prev) => [...prev, id]);
                        else setSelectedServices((prev) => prev.filter((sid) => sid !== id));
                      }}
                      className="form-checkbox h-5 w-5 text-blue-600 rounded"
                    />
                    <span className="text-gray-700 text-sm">{service.name}</span>
                  </label>
                ))}
              </div>

              <button
                onClick={handCreateSlots}
                disabled={loading || !selectedServices.length || !selectedDoctorId}
                className="mt-3 w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium shadow hover:bg-blue-700 disabled:bg-gray-300"
              >
                <PlusCircle className="w-4 h-4" />
                Tạo lịch khám
              </button>
            </div>
          </div>
        </div>

        {/* Service Tabs */}
        <div className="flex flex-wrap gap-2">
          {services.map((service) => (
            <button
              key={service.id}
              onClick={() => setSelectedServiceId(service.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedServiceId === service.id
                  ? "bg-blue-600 text-white shadow"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {service.name}
            </button>
          ))}
        </div>

        {/* Slot Table */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="p-5 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800">
              Lịch khám ngày {new Date(selectedDate).toLocaleDateString("vi-VN")}
            </h2>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-12 text-gray-500 gap-2">
              <Loader2 className="animate-spin w-5 h-5" /> Đang tải...
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-blue-600 text-white">
                  <tr>
                    <th className="px-4 py-3 text-left">TT</th>
                    <th className="px-4 py-3 text-left">Bắt đầu</th>
                    <th className="px-4 py-3 text-left">Kết thúc</th>
                    <th className="px-4 py-3 text-left">Trạng thái</th>
                    <th className="px-4 py-3 text-left">Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {slotsToDisplay.length > 0 ? (
                    slotsToDisplay.map((slot, index) => (
                      <tr key={slot.id} className="border-b border-gray-200 hover:bg-gray-50 transition">
                        <td className="px-4 py-3">{index + 1}</td>
                        <td className="px-4 py-3">
                          {new Date(slot.startTime).toLocaleTimeString("vi-VN", {
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: false,
                          })}
                        </td>
                        <td className="px-4 py-3">
                          {new Date(slot.endTime).toLocaleTimeString("vi-VN", {
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: false,
                          })}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-1 rounded-lg text-xs font-medium ${
                              slot.isBooked ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
                            }`}
                          >
                            {slot.isBooked ? "Đã đặt" : "Trống"}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              className="sr-only peer"
                              checked={slot.isActive}
                              onChange={() => toggleSlotStatus(slot)}
                              disabled={slot.isBooked}
                            />
                            <div
                              className={`w-11 h-6 rounded-full transition-colors relative ${
                                slot.isBooked
                                  ? "bg-gray-400 cursor-not-allowed"
                                  : "bg-gray-200 peer-checked:bg-green-500"
                              }`}
                            >
                              <div
                                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                                  slot.isActive ? "translate-x-5" : ""
                                }`}
                              ></div>
                            </div>
                          </label>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="px-4 py-8 text-center text-gray-500">
                        {selectedServiceId
                          ? "Chưa có slot nào cho dịch vụ này"
                          : "Vui lòng chọn dịch vụ để xem lịch khám"}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
