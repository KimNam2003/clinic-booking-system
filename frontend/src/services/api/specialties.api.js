import axios from 'axios';
import { BASE_URL } from '../../constants/constant';

const API_BASE = `${BASE_URL}/specialties`;

  const getAuthHeader = () => {
    const token = localStorage.getItem("access_token"); // hoặc lấy từ context/state
    return { Authorization: `Bearer ${token}` };
  };

  export async function getSpecialties(query = {}) {
    try {
      const res = await axios.get(API_BASE, { params: query });
      return res; // trả về toàn bộ response
    } catch (error) {
      console.error("Error fetching specialties:", error);
      throw error;
    }
  }

  // Lấy chuyên khoa theo ID
  export async function getSpecialtyById(id) {
    try {
      const res = await axios.get(`${API_BASE}?specialtyId=${id}`)
      return res.data; // trả về dữ liệu chuyên khoa
    } catch (error) {
      console.error(`Error fetching specialty with id ${id}:`, error);
      throw error;
    }
  }

  // Tạo chuyên khoa
export const createSpecialty = (data) =>
  axios.post(API_BASE, data, {
    headers: {
      ...getAuthHeader(), // giữ Authorization
      // Không set Content-Type
    },
  });

export const updateSpecialty = (id, data) =>
  axios.put(`${API_BASE}/${id}`, data, {
    headers: {
      ...getAuthHeader(),
      // Không set Content-Type
    },
  });
  // Xóa chuyên khoa
  export const deleteSpecialty = (id) =>
    axios.delete(`${API_BASE}/${id}`, {
      headers: getAuthHeader(),
    });