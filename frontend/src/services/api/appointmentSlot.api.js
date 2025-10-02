import axios from "axios";
import { BASE_URL } from "../../constants/constant";

  export const getSlotsByDate = (scheduleId, serviceId, date) =>
    axios.get(
      `${BASE_URL}/appointment-slots/by-date?scheduleId=${scheduleId}&serviceId=${serviceId}&date=${date}`
    );

  export const generateSlots = (scheduleIds, serviceIds, date) => {
    const payload = {
      scheduleIds: Array.isArray(scheduleIds) ? scheduleIds.map(Number) : [],
      serviceIds: Array.isArray(serviceIds)? serviceIds.map(Number) : [Number(serviceIds)],      
      date: new Date(date).toISOString(),
    };
    return axios.post(`${BASE_URL}/appointment-slots`, payload);
  };

    export const updateSlotIsActive = async (slotId, isActive) => {
    try {
      const res = await axios.patch(`${BASE_URL}/appointment-slots/${slotId}/active`, { isActive });
      return res.data;
    } catch (err) {
      console.error(`Error updating slot ${slotId} isActive:`, err);
      throw err;
    }
  };

  export const updateAppointmentSlot = async (slotId, isActive) => {
    try {
      const res = await axios.patch(`${BASE_URL}/appointment-slots/${slotId}/active`, { isActive });
      return res.data;
    } catch (err) {
      console.error(`Error updating slot ${slotId} isActive:`, err);
      throw err;
    }
  };
  

  export const deleteSlot = (slotId) =>
    axios.delete(`${BASE_URL}/appointment-slots/${slotId}`);
