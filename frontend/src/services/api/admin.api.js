import axios from "axios";
import { BASE_URL } from "../../constants/constant";

export async function getAdmins({ page, limit, search, role }) {
  try {
    const token = localStorage.getItem("access_token");
    const res = await axios.get(`${BASE_URL}/users`, {
      params: { page, limit, search, role },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Failed to fetch admins";
    throw new Error(message);
  }
}

// Lấy chi tiết 1 admin
export async function getAdminById(adminId) {
  try {
    const token = localStorage.getItem("access_token");
    const res = await axios.get(`${BASE_URL}/users/${adminId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Failed to fetch admin";
    throw new Error(message);
  }
}

// Tạo mới admin
export async function createAdmin(payload) {
  try {
    const token = localStorage.getItem("access_token");
    const res = await axios.post(`${BASE_URL}/users/sign-up`, payload);
    return res.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Failed to create admin";
    throw new Error(message);
  }
}

// Cập nhật admin
export async function updateAdmin(adminId, payload) {
  try {
    const token = localStorage.getItem("access_token");
    const res = await axios.patch(`${BASE_URL}/users/${adminId}`, payload, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    return res.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Failed to update admin";
    throw new Error(message);
  }
}

// Xóa admin
export async function deleteAdmin(adminId) {
  try {
    const token = localStorage.getItem("access_token");
    const res = await axios.delete(`${BASE_URL}/users/${adminId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Failed to delete admin";
    throw new Error(message);
  }
}
