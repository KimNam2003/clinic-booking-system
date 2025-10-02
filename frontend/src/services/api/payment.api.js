import axios from "axios";
import { BASE_URL } from "../../constants/constant";

// Lấy token từ localStorage
const getAuthHeader = () => {
  const token = localStorage.getItem("access_token");
  if (!token) throw new Error("Missing access token");
  return { Authorization: `Bearer ${token}` };
};

/** ==================== API Thanh toán ==================== */

// Tạo link thanh toán VNPay
export const createVnpayPayment = async ({ appointmentId, amount }) => {
  console.log("🚀 Sending VNPay request", { appointmentId, amount });
  if (!appointmentId || !amount) throw new Error("Missing appointmentId or amount");
  try {
    const res = await axios.post(`${BASE_URL}/payments/vnpay/url`, { appointmentId, amount });
    console.log("✅ VNPay response", res.data);
    return res.data;
  } catch (error) {
    console.error("❌ Error creating VNPay payment:", error);
    throw error;
  }
};


// Callback từ VNPay (FE gọi backend verify)
export const handleVnpayReturn = async (queryParams) => {
  try {
    const res = await axios.get(`${BASE_URL}/payments/vnpay/return`, {
      headers: getAuthHeader(),
      params: queryParams, // query params từ URL VNPay redirect
    });
    return res.data; // { message, payment }
  } catch (error) {
    console.error("❌ Error handling VNPay return:", error);
    throw error;
  }
};
