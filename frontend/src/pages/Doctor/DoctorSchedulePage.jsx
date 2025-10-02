import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/useAuth";
import { getWeekDayByDate } from "../../utils/getDay";
import { Loader2, CalendarDays, PlusCircle } from "lucide-react";
import DateDropdown from "../../utils/formatDate";
import { getDoctorById } from "../../services/api/doctor.api";
import { getServicesByDoctorId } from "../../services/api/services.api";
import { generateSlots, getSlotsByDate, updateSlotIsActive } from "../../services/api/appointmentSlot.api";

export default function DoctorSchedule() {
  const { user } = useAuth();
  const doctorId = user?.roleId;

  const [schedules, setSchedules] = useState([]);
  const [services, setServices] = useState([]);
  const [slotsByScheduleService, setSlotsByScheduleService] = useState({});
  const [selectedServiceId, setSelectedServiceId] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [selectedServices, setSelectedServices] = useState([]);
  const [scheduleIds, setScheduleIds] = useState(null);
  const [loading, setLoading] = useState(false);

  // Lọc scheduleId theo ngày
  useEffect(() => {
    if (!schedules.length) return;
    const ids = schedules.filter((s) => s.weekday === getWeekDayByDate(selectedDate)).map((s) => s.id);
    setScheduleIds(ids);
  }, [schedules, selectedDate]);

  // Lấy schedules bác sĩ
  useEffect(() => {
    if (!doctorId) return;
    setLoading(true);
    getDoctorById(doctorId)
      .then((res) => {
        const schedulesData = Array.isArray(res.data?.schedules) ? res.data.schedules : [];
        console.log("scheduleData", res);
        setSchedules(schedulesData);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [doctorId]);

  // Lấy dịch vụ bác sĩ
  useEffect(() => {
    if (!doctorId) return;

    getServicesByDoctorId(doctorId)
      .then((res) => {
        const data = res.data.data || []; // lấy mảng dịch vụ
        console.log("service", data);
        setServices(data);
        if (data.length > 0 && !selectedServiceId) setSelectedServiceId(data[0].id);
      })
      .catch(console.error);
  }, [doctorId]);

  // Lấy slots theo ngày + dịch vụ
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

      const newSlotsByScheduleService = {};
      results.forEach((r) => {
        newSlotsByScheduleService[r.scheduleId] = {
          [selectedServiceId]: r.data,
        };
      });

      setSlotsByScheduleService(newSlotsByScheduleService);
      setLoading(false);
    };

    fetchSlots();
  }, [schedules, selectedServiceId, selectedDate]);

  const slots = selectedServiceId
    ? schedules.flatMap((s) => slotsByScheduleService[s.id]?.[selectedServiceId] || [])
    : [];

  // Chỉ hiển thị slot active cho bệnh nhân, admin hiển thị tất cả
  const slotsToDisplay = slots.filter((slot) => slot.isActive === true);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <CalendarDays className="w-7 h-7 text-blue-600" />
          <h1 className="text-2xl font-bold text-gray-800">Thời khóa biểu </h1>
        </div>

        {/* Controls */}
        <div className="bg-white p-5 rounded-2xl shadow-md space-y-6">
          {/* Date Selection */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-blue-600" />
              Chọn ngày khám
            </label>
            <DateDropdown selectedDate={selectedDate} onChange={setSelectedDate} />
          </div>
        </div>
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

        {/* Slot Table chỉ có trạng thái */}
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
                        </td>{" "}
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="px-4 py-8 text-center text-gray-500">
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
