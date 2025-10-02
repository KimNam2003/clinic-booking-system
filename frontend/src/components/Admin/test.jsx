import React, { useState } from "react";
import {
  Calendar,
  Users,
  UserCheck,
  Activity,
  Bell,
  Settings,
  Search,
  Filter,
  Plus,
  Eye,
  Edit3,
  Trash2,
  Clock,
  MapPin,
  Phone,
  Mail,
  ChevronDown,
  BarChart3,
  TrendingUp,
  DollarSign,
  Star,
  CheckCircle,
  XCircle,
  AlertCircle,
  Heart,
  Stethoscope,
  Shield,
  Award,
  Target,
  Zap,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  // Mock data cho charts
  const appointmentData = [
    { name: "T2", appointments: 45, completed: 38 },
    { name: "T3", appointments: 52, completed: 45 },
    { name: "T4", appointments: 38, completed: 32 },
    { name: "T5", appointments: 65, completed: 58 },
    { name: "T6", appointments: 48, completed: 42 },
    { name: "T7", appointments: 35, completed: 30 },
    { name: "CN", appointments: 28, completed: 25 },
  ];

  const revenueData = [
    { month: "T1", revenue: 45 },
    { month: "T2", revenue: 52 },
    { month: "T3", revenue: 38 },
    { month: "T4", revenue: 65 },
    { month: "T5", revenue: 78 },
    { month: "T6", revenue: 85 },
    { month: "T7", revenue: 95 },
    { month: "T8", revenue: 88 },
    { month: "T9", revenue: 92 },
  ];

  const specialtyData = [
    { name: "Khám tổng quát", value: 35, color: "#3B82F6" },
    { name: "Tim mạch", value: 25, color: "#10B981" },
    { name: "Da liễu", value: 20, color: "#F59E0B" },
    { name: "Nhi khoa", value: 15, color: "#EF4444" },
    { name: "Khác", value: 5, color: "#8B5CF6" },
  ];

  // Mock data
  const stats = [
    {
      title: "Tổng lịch hẹn",
      value: "1,247",
      change: "+12%",
      icon: Calendar,
      gradient: "from-blue-500 to-blue-600",
      bgPattern: "bg-blue-50",
    },
    {
      title: "Bệnh nhân",
      value: "892",
      change: "+5%",
      icon: Users,
      gradient: "from-emerald-500 to-emerald-600",
      bgPattern: "bg-emerald-50",
    },
    {
      title: "Bác sĩ hoạt động",
      value: "24",
      change: "+2%",
      icon: UserCheck,
      gradient: "from-purple-500 to-purple-600",
      bgPattern: "bg-purple-50",
    },
    {
      title: "Doanh thu tháng",
      value: "850M",
      change: "+18%",
      icon: DollarSign,
      gradient: "from-amber-500 to-amber-600",
      bgPattern: "bg-amber-50",
    },
  ];

  const appointments = [
    {
      id: 1,
      patient: "Nguyễn Văn An",
      doctor: "BS. Trần Thị Mai",
      time: "09:00",
      date: "15/09/2025",
      status: "confirmed",
      type: "Khám tổng quát",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
    },
    {
      id: 2,
      patient: "Lê Thị Hương",
      doctor: "BS. Phạm Văn Đức",
      time: "10:30",
      date: "15/09/2025",
      status: "pending",
      type: "Tim mạch",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b647?w=150",
    },
    {
      id: 3,
      patient: "Hoàng Minh Tuấn",
      doctor: "BS. Vũ Thị Lan",
      time: "14:00",
      date: "15/09/2025",
      status: "completed",
      type: "Da liễu",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    },
    {
      id: 4,
      patient: "Phan Thị Nga",
      doctor: "BS. Đỗ Văn Hùng",
      time: "15:30",
      date: "15/09/2025",
      status: "cancelled",
      type: "Nhi khoa",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    },
  ];

  const doctors = [
    {
      id: 1,
      name: "BS. Trần Thị Mai",
      specialty: "Khám tổng quát",
      patients: 45,
      rating: 4.8,
      status: "online",
      avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150",
      experience: "12 năm",
      nextAppointment: "09:30",
    },
    {
      id: 2,
      name: "BS. Phạm Văn Đức",
      specialty: "Tim mạch",
      patients: 32,
      rating: 4.9,
      status: "busy",
      avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150",
      experience: "15 năm",
      nextAppointment: "11:00",
    },
    {
      id: 3,
      name: "BS. Vũ Thị Lan",
      specialty: "Da liễu",
      patients: 28,
      rating: 4.7,
      status: "offline",
      avatar: "https://images.unsplash.com/photo-1594824375057-e09c9d1b22e8?w=150",
      experience: "8 năm",
      nextAppointment: "14:30",
    },
    {
      id: 4,
      name: "BS. Đỗ Văn Hùng",
      specialty: "Nhi khoa",
      patients: 38,
      rating: 4.8,
      status: "online",
      avatar: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=150",
      experience: "10 năm",
      nextAppointment: "16:00",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "confirmed":
        return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "pending":
        return "bg-amber-100 text-amber-800 border-amber-200";
      case "completed":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="h-3 w-3 mr-1" />;
      case "pending":
        return <AlertCircle className="h-3 w-3 mr-1" />;
      case "completed":
        return <CheckCircle className="h-3 w-3 mr-1" />;
      case "cancelled":
        return <XCircle className="h-3 w-3 mr-1" />;
      default:
        return null;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "confirmed":
        return "Đã xác nhận";
      case "pending":
        return "Chờ xác nhận";
      case "completed":
        return "Hoàn thành";
      case "cancelled":
        return "Đã hủy";
      default:
        return status;
    }
  };

  const getDoctorStatusColor = (status) => {
    switch (status) {
      case "online":
        return "bg-emerald-400 shadow-emerald-400/50";
      case "busy":
        return "bg-amber-400 shadow-amber-400/50";
      case "offline":
        return "bg-gray-400 shadow-gray-400/50";
      default:
        return "bg-gray-400 shadow-gray-400/50";
    }
  };

  const Sidebar = () => (
    <div className="w-72 bg-white shadow-2xl h-full fixed left-0 top-0 z-30 border-r border-gray-100">
      {/* Header với gradient */}
      <div className="p-8 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="flex items-center space-x-3">
          <div className="bg-white/20 backdrop-blur-sm p-2 rounded-xl">
            <Stethoscope className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold">MedBooking</h1>
            <p className="text-blue-100 text-sm">Admin Dashboard</p>
          </div>
        </div>
      </div>

      <nav className="mt-2 px-4">
        {[
          { id: "dashboard", label: "Tổng quan", icon: BarChart3, color: "text-blue-500" },
          { id: "appointments", label: "Lịch hẹn", icon: Calendar, color: "text-emerald-500" },
          { id: "doctors", label: "Bác sĩ", icon: UserCheck, color: "text-purple-500" },
          { id: "patients", label: "Bệnh nhân", icon: Users, color: "text-amber-500" },
          { id: "analytics", label: "Thống kê", icon: TrendingUp, color: "text-pink-500" },
          { id: "settings", label: "Cài đặt", icon: Settings, color: "text-gray-500" },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center px-4 py-3 my-1 text-left rounded-xl transition-all duration-200 ${
              activeTab === item.id
                ? "bg-gradient-to-r from-blue-50 to-purple-50 border-r-4 border-blue-500 text-blue-700 shadow-lg transform scale-105"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-800 hover:transform hover:scale-102"
            }`}
          >
            <item.icon className={`mr-4 h-5 w-5 ${activeTab === item.id ? "text-blue-500" : item.color}`} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Quick Stats trong sidebar */}
      <div className="mx-4 mt-8 p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border">
        <h4 className="text-sm font-semibold text-gray-700 mb-3">Hôm nay</h4>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Lịch hẹn mới</span>
            <span className="font-bold text-blue-600">12</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Đang chờ</span>
            <span className="font-bold text-amber-600">5</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Hoàn thành</span>
            <span className="font-bold text-emerald-600">28</span>
          </div>
        </div>
      </div>
    </div>
  );

  const Header = () => (
    <header className="bg-white/80 backdrop-blur-xl shadow-sm border-b border-gray-100 ml-72 px-8 py-6 sticky top-0 z-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              {activeTab === "dashboard" && "Tổng quan hệ thống"}
              {activeTab === "appointments" && "Quản lý lịch hẹn"}
              {activeTab === "doctors" && "Quản lý bác sĩ"}
              {activeTab === "patients" && "Quản lý bệnh nhân"}
              {activeTab === "analytics" && "Thống kê & Báo cáo"}
              {activeTab === "settings" && "Cài đặt hệ thống"}
            </h2>
            <p className="text-gray-500 mt-1">
              {new Date().toLocaleDateString("vi-VN", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm kiếm bệnh nhân, bác sĩ..."
              className="pl-12 pr-6 py-3 w-80 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 transition-all"
            />
          </div>

          <button className="relative p-3 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-all">
            <Bell className="h-6 w-6" />
            <span className="absolute -top-1 -right-1 h-5 w-5 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
              3
            </span>
          </button>

          <div className="flex items-center space-x-3 bg-gray-50 rounded-2xl px-4 py-2 cursor-pointer hover:bg-gray-100 transition-all">
            <img
              className="h-10 w-10 rounded-xl object-cover border-2 border-white shadow-lg"
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
              alt="Admin"
            />
            <div className="hidden md:block">
              <p className="text-sm font-semibold text-gray-800">Dr. Admin</p>
              <p className="text-xs text-gray-500">Quản trị viên</p>
            </div>
            <ChevronDown className="h-4 w-4 text-gray-400" />
          </div>
        </div>
      </div>
    </header>
  );

  const StatsCards = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <div key={index} className="group">
          <div
            className={`bg-gradient-to-br ${stat.gradient} rounded-2xl shadow-xl p-6 text-white transform transition-all duration-300 hover:scale-105 hover:shadow-2xl`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium">{stat.title}</p>
                <p className="text-3xl font-bold mt-2">{stat.value}</p>
                <div className="flex items-center mt-3">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  <span className="text-sm font-medium">{stat.change}</span>
                </div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
                <stat.icon className="h-8 w-8" />
              </div>
            </div>
            <div className="mt-4 bg-white/10 rounded-xl p-2">
              <div className="bg-white/20 h-2 rounded-full">
                <div className="bg-white h-2 rounded-full w-3/4"></div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const AppointmentsTable = () => (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-gray-800">Lịch hẹn gần đây</h3>
            <p className="text-gray-600 text-sm mt-1">Quản lý và theo dõi lịch hẹn</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center px-4 py-2 text-sm border border-gray-200 rounded-xl hover:bg-gray-50 transition-all">
              <Filter className="h-4 w-4 mr-2" />
              Lọc
            </button>
            <button className="flex items-center px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm rounded-xl hover:shadow-lg transform hover:scale-105 transition-all">
              <Plus className="h-4 w-4 mr-2" />
              Thêm lịch hẹn
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Bệnh nhân
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Bác sĩ
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Thời gian
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Chuyên khoa
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Trạng thái
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {appointments.map((appointment) => (
              <tr
                key={appointment.id}
                className="hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-purple-50/50 transition-all duration-200"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <img
                      className="h-12 w-12 rounded-xl object-cover border-2 border-gray-200"
                      src={appointment.avatar}
                      alt=""
                    />
                    <div className="ml-4">
                      <div className="text-sm font-semibold text-gray-900">{appointment.patient}</div>
                      <div className="text-xs text-gray-500">Mã: #BN{appointment.id.toString().padStart(4, "0")}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900">{appointment.doctor}</div>
                  <div className="text-xs text-gray-500">Chuyên khoa {appointment.type}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center text-sm text-gray-900">
                    <Clock className="h-4 w-4 mr-2 text-blue-500" />
                    <div>
                      <div className="font-medium">{appointment.time}</div>
                      <div className="text-xs text-gray-500">{appointment.date}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full border border-blue-200">
                    {appointment.type}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center px-3 py-1 text-xs font-medium rounded-full border ${getStatusColor(
                      appointment.status
                    )}`}
                  >
                    {getStatusIcon(appointment.status)}
                    {getStatusText(appointment.status)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-all">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="p-2 text-emerald-600 hover:bg-emerald-100 rounded-lg transition-all">
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const DoctorsGrid = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {doctors.map((doctor) => (
        <div
          key={doctor.id}
          className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <div className="relative">
                <img
                  className="h-16 w-16 rounded-2xl object-cover border-3 border-white shadow-lg"
                  src={doctor.avatar}
                  alt={doctor.name}
                />
                <div
                  className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white shadow-lg ${getDoctorStatusColor(
                    doctor.status
                  )}`}
                ></div>
              </div>
              <div className="ml-4">
                <h4 className="text-lg font-bold text-gray-900">{doctor.name}</h4>
                <p className="text-sm font-medium text-blue-600">{doctor.specialty}</p>
                <p className="text-xs text-gray-500">{doctor.experience} kinh nghiệm</p>
              </div>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
              <div className="flex items-center">
                <Users className="h-4 w-4 text-blue-500 mr-2" />
                <span className="text-sm font-medium text-gray-700">Bệnh nhân</span>
              </div>
              <span className="text-sm font-bold text-blue-600">{doctor.patients}</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl">
              <div className="flex items-center">
                <Star className="h-4 w-4 text-amber-500 mr-2" />
                <span className="text-sm font-medium text-gray-700">Đánh giá</span>
              </div>
              <div className="flex items-center">
                <span className="text-sm font-bold text-amber-600 mr-1">{doctor.rating}</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3 w-3 ${
                        i < Math.floor(doctor.rating) ? "text-amber-400 fill-current" : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl">
              <div className="flex items-center">
                <Clock className="h-4 w-4 text-emerald-500 mr-2" />
                <span className="text-sm font-medium text-gray-700">Lịch tiếp theo</span>
              </div>
              <span className="text-sm font-bold text-emerald-600">{doctor.nextAppointment}</span>
            </div>
          </div>

          <div className="flex space-x-2">
            <button className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium rounded-xl hover:shadow-lg transform hover:scale-105 transition-all">
              Xem chi tiết
            </button>
            <button className="px-4 py-2 border border-gray-200 text-gray-600 text-sm rounded-xl hover:bg-gray-50 transition-all">
              <Edit3 className="h-4 w-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  const ChartsSection = () => (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
      {/* Line Chart */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-800">Lịch hẹn theo tuần</h3>
            <p className="text-gray-500 text-sm">Thống kê lịch hẹn và hoàn thành</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
              <span className="text-xs text-gray-600">Tổng lịch hẹn</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-emerald-500 rounded-full mr-2"></div>
              <span className="text-xs text-gray-600">Hoàn thành</span>
            </div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={appointmentData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
            <YAxis stroke="#6b7280" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              }}
            />
            <Line
              type="monotone"
              dataKey="appointments"
              stroke="#3B82F6"
              strokeWidth={3}
              dot={{ fill: "#3B82F6", strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: "#3B82F6", strokeWidth: 2 }}
            />
            <Line
              type="monotone"
              dataKey="completed"
              stroke="#10B981"
              strokeWidth={3}
              dot={{ fill: "#10B981", strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: "#10B981", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
        <div className="mb-6">
          <h3 className="text-lg font-bold text-gray-800">Phân bố chuyên khoa</h3>
          <p className="text-gray-500 text-sm">Thống kê theo chuyên khoa khám</p>
        </div>
        <div className="flex items-center justify-center">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={specialtyData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {specialtyData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-4">
          {specialtyData.map((item, index) => (
            <div key={index} className="flex items-center">
              <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
              <span className="text-xs text-gray-600">{item.name}</span>
              <span className="ml-auto text-xs font-semibold text-gray-800">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const RevenueChart = () => (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-gray-800">Doanh thu theo tháng</h3>
          <p className="text-gray-500 text-sm">Triệu VNĐ</p>
        </div>
        <div className="flex items-center space-x-2">
          <button className="px-3 py-1 text-xs bg-blue-100 text-blue-600 rounded-full">2024</button>
          <button className="px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">2023</button>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={revenueData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
          <YAxis stroke="#6b7280" fontSize={12} />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
            }}
          />
          <Bar dataKey="revenue" fill="url(#revenueGradient)" radius={[4, 4, 0, 0]} />
          <defs>
            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.9} />
              <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.9} />
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );

  const QuickActions = () => (
    <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl shadow-xl p-6 text-white">
      <h3 className="text-lg font-bold mb-4">Thao tác nhanh</h3>
      <div className="grid grid-cols-2 gap-4">
        <button className="flex flex-col items-center p-4 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-all">
          <Plus className="h-6 w-6 mb-2" />
          <span className="text-sm font-medium">Thêm lịch hẹn</span>
        </button>
        <button className="flex flex-col items-center p-4 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-all">
          <UserCheck className="h-6 w-6 mb-2" />
          <span className="text-sm font-medium">Thêm bác sĩ</span>
        </button>
        <button className="flex flex-col items-center p-4 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-all">
          <Users className="h-6 w-6 mb-2" />
          <span className="text-sm font-medium">Đăng ký BN</span>
        </button>
        <button className="flex flex-col items-center p-4 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-all">
          <BarChart3 className="h-6 w-6 mb-2" />
          <span className="text-sm font-medium">Xem báo cáo</span>
        </button>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div>
            <StatsCards />
            <ChartsSection />
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
              <div className="xl:col-span-2">
                <RevenueChart />
              </div>
              <QuickActions />
            </div>
            <AppointmentsTable />
          </div>
        );
      case "appointments":
        return <AppointmentsTable />;
      case "doctors":
        return (
          <div>
            <div className="mb-6 flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <button className="flex items-center px-4 py-2 text-sm border border-gray-200 rounded-xl hover:bg-gray-50 transition-all">
                  <Filter className="h-4 w-4 mr-2" />
                  Lọc theo chuyên khoa
                </button>
              </div>
              <button className="flex items-center px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm rounded-xl hover:shadow-lg transform hover:scale-105 transition-all">
                <Plus className="h-4 w-4 mr-2" />
                Thêm bác sĩ mới
              </button>
            </div>
            <DoctorsGrid />
          </div>
        );
      default:
        return (
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                <Settings className="h-12 w-12 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Tính năng đang phát triển</h3>
              <p className="text-gray-600">Nội dung cho "{activeTab}" sẽ được cập nhật sớm.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      <Sidebar />
      <Header />

      <main className="ml-72 pt-4 p-8">{renderContent()}</main>
    </div>
  );
};

export default AdminDashboard;
