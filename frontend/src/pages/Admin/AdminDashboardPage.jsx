import { useState, useEffect } from "react";
import { Users, UserCheck, Calendar, Activity, Clock } from "lucide-react";
import {
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  LineChart,
  Line,
} from "recharts";

import { getAllDoctors } from "../../services/api/doctor.api";
import { getAllPatients } from "../../services/api/patient.api";
import { getSpecialties } from "../../services/api/specialties.api";
import { getAllServices } from "../../services/api/services.api";
import { getAppointments } from "../../services/api/appointment.api";

// Hàm helper tính doanh thu theo dateType
const calculateRevenueByDateType = (appointments, dateType = "day") => {
  const completedAppointments = appointments.filter((a) => a.status === "completed");

  const revenueMap = completedAppointments.reduce((acc, a) => {
    const endTime = new Date(a.slot.endTime);
    let key;

    if (dateType === "day") key = endTime.toISOString().split("T")[0]; // YYYY-MM-DD
    else if (dateType === "month")
      key = `${endTime.getFullYear()}-${String(endTime.getMonth() + 1).padStart(2, "0")}`; // YYYY-MM
    else if (dateType === "year") key = `${endTime.getFullYear()}`; // YYYY

    if (!acc[key]) acc[key] = 0;
    acc[key] += parseFloat(a.price);
    return acc;
  }, {});

  return Object.entries(revenueMap).map(([date, revenue]) => ({ date, revenue }));
};

export default function AdminDashboard() {
  const [doctorsCount, setDoctorsCount] = useState(0);
  const [patientsCount, setPatientsCount] = useState(0);
  const [specialtiesCount, setSpecialtiesCount] = useState(0);
  const [servicesCount, setServicesCount] = useState(0);
  const [appointments, setAppointments] = useState([]);
  const [totalAppointmentsToday, setTotalAppointmentsToday] = useState(0);
  const [loading, setLoading] = useState(true);
  const [dateType, setDateType] = useState("day"); // day/month/year
  const [revenueData, setRevenueData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const [doctorsRes, patientsRes, specialtiesRes, servicesRes, appointmentsRes] = await Promise.all([
          getAllDoctors(),
          getAllPatients(),
          getSpecialties(),
          getAllServices(),
          getAppointments(),
        ]);

        setDoctorsCount(doctorsRes.total);
        setPatientsCount(patientsRes.total);
        setSpecialtiesCount(specialtiesRes.data.total);
        setServicesCount(servicesRes.data.total);
        setAppointments(appointmentsRes.data || []);

        const today = new Date().toISOString().split("T")[0];
        const todayAppointments = (appointmentsRes.data || []).filter((a) => a.slot.startTime?.startsWith(today));
        setTotalAppointmentsToday(todayAppointments.length);

        const revenue = calculateRevenueByDateType(appointmentsRes.data || [], dateType).sort(
          (a, b) => new Date(a.date) - new Date(b.date)
        );
        setRevenueData(revenue);

        setLoading(false);
      } catch (err) {
        console.error("Lỗi khi fetch API:", err);
      }
    }
    fetchData();
  }, [dateType]);

  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  const recentAppointments = appointments
    .filter((a) => a.status === "completed" && new Date(a.slot.endTime) <= now)
    .sort((a, b) => new Date(b.slot.endTime) - new Date(a.slot.endTime)) // mới nhất lên trước
    .slice(0, 3);
  const upcomingAppointments = appointments.filter(
    (a) => new Date(a.slot.startTime) >= now && (a.status === "confirmed" || a.status === "pending")
  );
  const monthlyAppointments = appointments.filter((a) => {
    const date = new Date(a.slot.startTime || a.date);
    return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
  });

  // Pie chart: trạng thái lịch hẹn
  const appointmentStatusData = [
    {
      name: "Đã xác nhận",
      value: monthlyAppointments.filter((a) => a.status === "confirmed").length,
      color: "#4ade80",
    },
    { name: "Đang chờ", value: monthlyAppointments.filter((a) => a.status === "pending").length, color: "#facc15" },
    {
      name: "Đã hoàn thành",
      value: monthlyAppointments.filter((a) => a.status === "completed").length,
      color: "#3b82f6",
    },
    { name: "Từ chối", value: monthlyAppointments.filter((a) => a.status === "rejected").length, color: "#ef4444" },
    { name: "Hủy", value: monthlyAppointments.filter((a) => a.status === "cancelled").length, color: "#9ca3af" },
  ];

  // Bar chart: top dịch vụ
  const serviceCountMap = {};
  appointments.forEach((a) => {
    const date = new Date(a.slot.startTime || a.date);
    if (date.getMonth() === currentMonth && date.getFullYear() === currentYear) {
      const serviceName = a.slot.service?.name || a.service || "Khác";
      serviceCountMap[serviceName] = (serviceCountMap[serviceName] || 0) + 1;
    }
  });

  const topServicesData = Object.entries(serviceCountMap)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  if (loading) return <p className="p-6">Đang tải dữ liệu...</p>;

  return (
    <div className="h-full flex flex-col space-y-6 p-6 bg-gray-50">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard
          title="Bác sĩ"
          value={doctorsCount}
          icon={<Users className="w-6 h-6 text-blue-600" />}
          bg="bg-blue-100"
        />
        <StatCard
          title="Bệnh nhân"
          value={patientsCount}
          icon={<UserCheck className="w-6 h-6 text-green-600" />}
          bg="bg-green-100"
        />
        <StatCard
          title="Chuyên khoa"
          value={specialtiesCount}
          icon={<Activity className="w-6 h-6 text-purple-600" />}
          bg="bg-purple-100"
        />
        <StatCard
          title="Dịch vụ"
          value={servicesCount}
          icon={<Calendar className="w-6 h-6 text-yellow-600" />}
          bg="bg-yellow-100"
        />
        <StatCard
          title="Tổng số lịch hẹn hôm nay"
          value={totalAppointmentsToday}
          icon={<Clock className="w-6 h-6 text-pink-600" />}
          bg="bg-pink-100"
        />
      </div>

      {/* Revenue LineChart */}
      <div className="bg-white rounded-xl p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900">Doanh thu</h3>
          <select
            value={dateType}
            onChange={(e) => setDateType(e.target.value)}
            className="border px-2 py-1 text-sm rounded"
          >
            <option value="day">Theo ngày</option>
            <option value="month">Theo tháng</option>
            <option value="year">Theo năm</option>
          </select>
        </div>

        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer className="outline-none">
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip formatter={(value) => value.toLocaleString("vi-VN") + " ₫"} />
              <Line type="monotone" dataKey="revenue" stroke="#8884d8" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Pie & Bar Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Tỷ lệ lịch hẹn</h3>
          <ResponsiveContainer width="100%" height={250} className="outline-none">
            <PieChart>
              <Pie data={appointmentStatusData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} label>
                {appointmentStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top dịch vụ</h3>
          <ResponsiveContainer width="100%" height={250} className="outline-none">
            <BarChart data={topServicesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={false} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#4ade80" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Appointments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ActivityList title="Lịch hẹn gần đây" activities={recentAppointments} />
        <ActivityList title="Lịch hẹn sắp tới" activities={upcomingAppointments} />
      </div>
    </div>
  );
}

const StatCard = ({ title, value, icon, bg }) => (
  <div className="bg-white rounded-xl p-6 flex items-center justify-between">
    <div>
      <p className="text-sm text-gray-600">{title}</p>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
    </div>
    <div className={`w-12 h-12 ${bg} rounded-lg flex items-center justify-center`}>{icon}</div>
  </div>
);

const ActivityList = ({ title, activities }) => (
  <div className="bg-white rounded-xl p-6">
    <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
    <div className="space-y-4">
      {activities.map((item) => (
        <div key={item.id} className="flex items-center justify-between">
          <div className="flex items-center">
            <Clock className="w-5 h-5 text-blue-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-gray-900">{item.patient?.fullName || item.patient}</p>
              <p className="text-xs text-gray-500">
                {item.slot.service?.name || item.service} •{" "}
                {new Date(item.slot.startTime || item.date).toLocaleString()}
              </p>
              <p className="text-xs text-gray-500">
                Thời gian :<b>{item.slot.service.duration_minutes}</b> phút
              </p>
              <p className="text-xs text-gray-500">
                Giá khám: <b>{Number(item.price).toLocaleString("vi-VN", { style: "currency", currency: "VND" })}</b>
              </p>
            </div>
          </div>
          <span
            className={`px-2 py-1 text-xs rounded-full ${
              item.status === "confirmed"
                ? "bg-green-100 text-green-800"
                : item.status === "completed"
                ? "bg-blue-100 text-blue-800"
                : "bg-yellow-100 text-yellow-800"
            }`}
          >
            {item.status === "confirmed" ? "Đã xác nhận" : item.status === "completed" ? "Đã hoàn thành" : "Đang chờ"}
          </span>
        </div>
      ))}
    </div>
  </div>
);
