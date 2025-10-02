import axios from 'axios';
import { BASE_URL } from '../../constants/constant';

  const getAuthHeader = () => {
    const token = localStorage.getItem("access_token"); // hoặc lấy từ context/state
    return { Authorization: `Bearer ${token}` };
  };

  // Lấy tất cả dịch vụ
  export const getAllServices = async ({ page = 1, limit = 10, specialtyId, name } = {}) => {
    const params = { page, limit, specialtyId, name };
    const res = await axios.get(`${BASE_URL}/services`, { params });
    return res;
  };

  // Lấy dịch vụ theo id
  export const getServiceById = async (id) => {
    const res = await axios.get(`${BASE_URL}/services?serviceId=${id}`);
    return res;
  };

  // Tạo dịch vụ mới
  export const createService = async (data) => {
    const res = await axios.post(`${BASE_URL}/services`, data);
    return res;
  };


  // Cập nhật dịch vụ
  export const updateService = async (id, data) => {
    const res = await axios.patch(`${BASE_URL}/services/${id}`, data, {
      headers: getAuthHeader(),
    });
    return res;
  };

  // Xóa dịch vụ
  export const deleteService = async (id) => {
    const res = await axios.delete(`${BASE_URL}/services/${id}`, {
      headers: getAuthHeader(),
    });
    return res;
  };
  // Lấy danh sách dịch vụ theo chuyên khoa
  export const getServicesBySpecialtyId = async (specialtyId) => {
    const res = await axios.get(`${BASE_URL}/services?specialtyId=${specialtyId}`);
    return res;
  };

  // Lấy danh sách dịch vụ theo bác sĩ
  export const getServicesByDoctorId = async (doctorId) => {
    const res = await axios.get(`${BASE_URL}/services?doctorId=${doctorId}`);
    return res;
  };

   export const addDoctorToService = async (serviceId, doctorIds) => {
    // Dữ liệu gửi lên server
    const data = { doctorIds };
    
    const res = await axios.post(
      `${BASE_URL}/services/${serviceId}/doctors`,
      data,
      { headers: getAuthHeader() }
    );
    
    return res;
  };
