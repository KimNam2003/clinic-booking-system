import axios from "axios";
import { BASE_URL } from "../../constants/constant";

const API_URL = `${BASE_URL}/doctor-off-days`;

// 📌 Lấy danh sách ngày nghỉ của 1 bác sĩ
export const getDayOffsByDoctor = async (doctorId) => {
  try {
    const res = await axios.get(`${API_URL}/${doctorId}`);
    return res.data;
  } catch (err) {
    console.error(`Error fetching day offs for doctor ${doctorId}:`, err);
    throw err;
  }
};

// 📌 Lấy tất cả ngày nghỉ (Admin) với filter
export const getAllDayOffs = async (query = {}) => {
  try {
    const res = await axios.get(API_URL, { params: query });
    return res.data;
  } catch (err) {
    console.error("Error fetching all day offs:", err);
    throw err;
  }
};

// 📌 Tạo mới ngày nghỉ
export const createDayOff = async (data) => {
  try {
    const res = await axios.post(API_URL, data);
    return res.data;
  } catch (err) {
    console.error("Error creating day off:", err);
    throw err;
  }
};

// 📌 Xóa (hủy) ngày nghỉ
export const deleteDayOff = async (id) => {
  try {
    const res = await axios.delete(`${API_URL}/${id}`);
    return res.data;
  } catch (err) {
    console.error(`Error deleting day off ${id}:`, err);
    throw err;
  }
};

export const updateDayOffStatus = async (id, status) => {
  const res = await axios.patch(`${API_URL}/${id}/status`, { status });
  return res.data;
};
