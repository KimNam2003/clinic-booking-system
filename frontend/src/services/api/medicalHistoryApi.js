import axios from "axios";
import { BASE_URL } from "../../constants/constant";

const MEDICAL_HISTORIES_URL = `${BASE_URL}/medical-histories`;
// Lấy token từ localStorage
const getAuthHeader = () => {
  const token = localStorage.getItem("access_token");
  if (!token) throw new Error("Missing access token");
  return { Authorization: `Bearer ${token}` };
};

// 1. Tạo mới lịch sử khám
export const createMedicalHistory = async ({ appointmentId, diagnosis, prescription, summary }) => {
  if (!appointmentId) throw new Error("Missing required field: appointmentId");
  try {
    const res = await axios.post(
      `${MEDICAL_HISTORIES_URL}`,
      { appointmentId, diagnosis, prescription, summary },
      { headers: getAuthHeader() }
    );
    return res.data;
  } catch (error) {
    console.error("❌ Error creating medical history:", error);
    throw error;
  }
};

// 2. Lấy danh sách lịch sử khám (theo patient)
export const getMedicalHistoriesByPatient = async () => {
  try {
    const res = await axios.get(`${MEDICAL_HISTORIES_URL}`, {
      headers: getAuthHeader(),
    });
    return res.data;
  } catch (error) {
    console.error("❌ Error fetching medical histories by patient:", error);
    throw error;
  }
};

// 3. Lấy chi tiết lịch sử khám theo ID
export const getMedicalHistoryById = async (id) => {
  if (!id) throw new Error("Medical history ID is required");
  try {
    const res = await axios.get(`${MEDICAL_HISTORIES_URL}/${id}`, {
      headers: getAuthHeader(),
    });
    return res.data;
  } catch (error) {
    console.error("❌ Error fetching medical history:", error);
    throw error;
  }
};

// 4. Cập nhật lịch sử khám
export const updateMedicalHistory = async (id, data) => {
  if (!id || !data) throw new Error("Missing ID or update data");
  try {
    const res = await axios.patch(
      `${MEDICAL_HISTORIES_URL}/${id}`,
      data,
      { headers: getAuthHeader() }
    );
    return res.data;
  } catch (error) {
    console.error("❌ Error updating medical history:", error);
    throw error;
  }
};

// 5. Xóa lịch sử khám
export const deleteMedicalHistory = async (id) => {
  if (!id) throw new Error("Medical history ID is required");
  try {
    const res = await axios.delete(`${MEDICAL_HISTORIES_URL}/${id}`, {
      headers: getAuthHeader(),
    });
    return res.data;
  } catch (error) {
    console.error("❌ Error deleting medical history:", error);
    throw error;
  }
};

// 6. Lấy danh sách lịch sử khám theo doctor (tùy filter bằng params)
export const getMedicalHistoriesByDoctor = async (params = {}) => {
  try {
    const res = await axios.get(`${BASE_URL}/medical-history`, {
      headers: getAuthHeader(),
      params, // ví dụ { fromDate, toDate, patientId }
    });
    return res.data;
  } catch (error) {
    console.error("❌ Error fetching medical histories by doctor:", error);
    throw error;
  }
};
