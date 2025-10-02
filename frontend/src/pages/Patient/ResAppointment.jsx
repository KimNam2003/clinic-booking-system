import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getAppointmentById, updateAppointment } from "../../services/api/appointment.api";
import { getSlotsByDate } from "../../services/api/appointmentSlot.api";
import DateDropdown from "../../utils/formatDate";
import { BASE_URL } from "../../constants/constant";

export default function ResAppointment() {
  const { id } = useParams(); // appointmentId
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [appointment, setAppointment] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [slots, setSlots] = useState([]);
  const [selectedSlotId, setSelectedSlotId] = useState(null);
  const [confirmLoading, setConfirmLoading] = useState(false);

  // Lấy thông tin lịch hẹn
  useEffect(() => {
    const fetchAppointment = async () => {
      try {
        const res = await getAppointmentById(id);
        setAppointment(res.data);
        setSelectedDate(res.data.slot.startTime.substring(0, 10));
      } catch (error) {
        alert("Không tìm thấy lịch hẹn");
        navigate(`/lich-hen/${id}`);
      } finally {
        setLoading(false);
      }
    };
    fetchAppointment();
  }, [id, navigate]);

  // Lấy slot khả dụng trong ngày dựa trên tất cả schedules của bác sĩ
  useEffect(() => {
    if (!selectedDate || !appointment) return;

    const doctor = appointment.slot.schedule.doctor;
    const serviceId = appointment.slot.service.id;

    // Lấy thứ trong tuần của ngày đã chọn
    const weekday = new Date(selectedDate).toLocaleString("en-US", { weekday: "long" });

    // Lọc schedules của bác sĩ theo thứ
    const schedules = doctor.schedules?.filter((s) => s.weekday.toLowerCase() === weekday.toLowerCase());

    if (!schedules || !schedules.length) {
      setSlots([]);
      setSelectedSlotId(null);
      return;
    }

    const fetchSlots = async () => {
      try {
        // Lấy slot từ tất cả schedules cùng ngày
        const results = await Promise.all(schedules.map((sch) => getSlotsByDate(sch.id, serviceId, selectedDate)));

        const mergedSlots = results
          .flatMap((res) => res.data || [])
          .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));

        console.log("mergedSlots", mergedSlots);

        setSlots(mergedSlots);
        setSelectedSlotId(null);
      } catch {
        setSlots([]);
        setSelectedSlotId(null);
      }
    };

    fetchSlots();
  }, [selectedDate, appointment]);

  if (loading) return <p className="text-center mt-10 animate-pulse text-lg">⏳ Đang tải...</p>;
  if (!appointment) return null;

  const doctor = appointment.slot.schedule.doctor;
  const oldSlot = appointment.slot;

  const handleConfirm = async () => {
    if (!selectedSlotId) return;

    const isConfirmed = window.confirm("Bạn có chắc chắn muốn đổi lịch hẹn không?");
    if (!isConfirmed) return;

    setConfirmLoading(true);
    try {
      await updateAppointment(id, selectedSlotId);
      alert("✅ Đổi lịch thành công");
      navigate(`/lich-hen/${id}`);
    } catch {
      alert("❌ Đổi lịch thất bại");
    } finally {
      setConfirmLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-2 mb-4 p-6 bg-white rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-cyan-700">🔄 Đổi lịch khám</h2>

      {/* Thông tin bác sĩ */}
      <div className="flex gap-4 mb-4">
        {doctor.avatarUrl ? (
          <img src={`${BASE_URL}/${doctor.avatarUrl}`} alt={doctor.fullName} className="w-20 h-20 rounded-full" />
        ) : (
          <div className="w-20 h-20 rounded-full bg-cyan-200 flex items-center justify-center text-4xl">👤</div>
        )}
        <div>
          <p className="text-lg font-semibold">{doctor.fullName}</p>
          <p className="text-base text-gray-600">{doctor.specialty?.name}</p>
        </div>
      </div>

      {/* Lịch cũ */}
      <div className="bg-gray-50 p-4 rounded mb-4 text-base">
        <p>
          <strong>Lịch cũ:</strong> {new Date(oldSlot.startTime).toLocaleString("vi-VN")} -{" "}
          {new Date(oldSlot.endTime).toLocaleTimeString("vi-VN")}
        </p>
        <p>
          <strong>Dịch vụ:</strong> {oldSlot.service?.name}
        </p>
        {appointment.note && (
          <p>
            <strong>Ghi chú:</strong> {appointment.note}
          </p>
        )}
      </div>

      {/* Chọn ngày mới */}
      <div className="mb-4">
        <label className="block mb-2 text-lg font-semibold">🗓 Chọn ngày mới:</label>
        <DateDropdown selectedDate={selectedDate} onChange={setSelectedDate} />
      </div>

      {/* Slot mới */}
      {selectedDate && (
        <>
          <p className="text-base text-cyan-700 font-semibold mb-2">
            Slot khả dụng ngày {selectedDate.split("-").reverse().join("/")}
          </p>
          <div className="grid grid-cols-3 gap-3 max-h-60 overflow-y-auto mb-4">
            {slots.length > 0 ? (
              slots.map((slot) => {
                const isCurrent = slot.id === oldSlot.id;
                const isBlocked = slot.isBooked && !isCurrent;
                const label = `${slot.startTime.substring(11, 16)} - ${slot.endTime.substring(11, 16)}`;

                return (
                  <button
                    key={slot.id}
                    disabled={isBlocked}
                    onClick={() => !isBlocked && setSelectedSlotId(slot.id)}
                    className={`px-4 py-2 rounded-lg text-base font-medium border transition
                      ${
                        isBlocked
                          ? "bg-gray-200 text-gray-400 border-gray-300 cursor-not-allowed"
                          : isCurrent
                          ? "bg-blue-100 border-blue-400"
                          : selectedSlotId === slot.id
                          ? "bg-cyan-600 text-white border-cyan-600"
                          : "bg-white hover:bg-cyan-100 border-gray-300"
                      }`}
                  >
                    {label} {isCurrent && "(Slot hiện tại)"}
                  </button>
                );
              })
            ) : (
              <p className="col-span-full text-gray-500 italic">Không có slot khả dụng.</p>
            )}
          </div>
        </>
      )}

      {/* Footer */}
      <div className="flex justify-end gap-3">
        <button
          onClick={() => navigate(`/lich-hen/${id}`)}
          className="px-4 py-2 border rounded-md text-base text-gray-600 hover:bg-gray-100"
        >
          Hủy
        </button>
        <button
          disabled={!selectedSlotId || confirmLoading}
          onClick={handleConfirm}
          className={`px-5 py-2 rounded-md text-white text-lg font-semibold ${
            selectedSlotId && !confirmLoading ? "bg-cyan-600 hover:bg-cyan-700" : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          {confirmLoading ? "⏳ Đang đổi..." : "Xác nhận đổi lịch"}
        </button>
      </div>
    </div>
  );
}
