// src/services/exportAppointmentPDF.js
import { jsPDF } from "jspdf";
import { RobotoNormal } from "../fonts/Roboto-normal";

export const exportAppointmentPDF = (appointment, diagnosis, prescription, summary, GENDER_LABELS) => {
  if (!appointment) return;

  const pdf = new jsPDF("p", "mm", "a4");
  const pageHeight = pdf.internal.pageSize.getHeight();
  let y = 10;
  const lineHeight = 7;
  const margin = 10;

  // 2️⃣ Thêm font từ biến, chỉ dùng cho PDF này
  pdf.addFileToVFS("RobotoNormal.ttf", RobotoNormal);
  pdf.addFont("RobotoNormal.ttf", "Roboto", "normal");
  pdf.setFont("Roboto");

  // Hàm thêm 1 dòng text, tự xuống trang khi cần
  const addLine = (text, options = {}) => {
    const { fontSize = 12, fontStyle = "normal", color = [0, 0, 0] } = options;
    pdf.setFontSize(fontSize);
    pdf.setFont("Roboto", fontStyle);
    pdf.setTextColor(...color);

    if (y > pageHeight - 20) {
      pdf.addPage();
      y = 10;
    }
    pdf.text(text, margin, y, { encoding: "Identity-H" });
    y += lineHeight;
  };

  const { patient, slot, status, price, note } = appointment;
  const service = slot?.service;
  const doctor = slot?.schedule?.doctor;
  const isCompleted = status === "completed";

  // Tiêu đề PDF
  pdf.setFontSize(20);
  pdf.setTextColor(0, 0, 150);
  const pageWidth = pdf.internal.pageSize.getWidth();
  pdf.text("PHIẾU KHÁM BỆNH", pageWidth / 2, y, { align: "center" });
  y += 10;


  addLine("Bệnh nhân", { fontSize: 14, color: [0, 0, 200] });
  addLine(`Họ tên: ${patient.fullName}`);
  addLine(`Ngày sinh: ${patient.dateOfBirth}`);
  addLine(`Số điện thoại: ${patient.phone}`);
  addLine(`Giới tính: ${GENDER_LABELS[patient.gender] || "Khác"}`);
  y += 6;

  addLine("Thông tin lịch hẹn", { fontSize: 14, color: [0, 150, 0] });
  addLine(`Dịch vụ: ${service?.name}`);
  addLine(`Giá: ${price.toLocaleString("vi-VN")} VND`);
  addLine(`Bác sĩ: ${doctor?.fullName}`);
  addLine(`Thời gian: ${new Date(slot.startTime).toLocaleString()} - ${new Date(slot.endTime).toLocaleTimeString()}`);
  addLine(`Ghi chú: ${note || "Không có"}`);
  y += 6;

  if (isCompleted) {
    addLine("Kết quả khám", { fontSize: 14, color: [128, 0, 128] });
    addLine(`Chẩn đoán: ${diagnosis || "Chưa có"}`);
    addLine(`Kê đơn thuốc: ${prescription || "Chưa có"}`);
    addLine(`Tóm tắt: ${summary || "Chưa có"}`);
  }

  // 4️⃣ Lưu file PDF
  pdf.save(`${appointment.patient.fullName} _ Khám ${appointment.slot.service.name}.pdf`);
};
