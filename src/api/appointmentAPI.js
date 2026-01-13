import axiosInstance from "./axiosInstance";


export const saveAppointment = (data) => {
  return axiosInstance.post("/appointment/createAppoint", data);
};

export const getAppointmentsByUser = () => {
  return axiosInstance.get("/appointment/getAppointmentsByUser");
};

export const updateAppointment = (id, data) => {
  return axiosInstance.put(`/appointment/updateAppoint/${id}`, data);
};

export const updateAppointmentStatus = (id, status) => {
  return axiosInstance.patch(
    `/appointment/statusUpdateByDoctor/${id}`,
    { status }
  );
};

export const showAppointmentsOfDoctor = () => {
  return axiosInstance.get("/appointment/showAppointmentsOfDoctor");
};

export const deleteAppointment = (id) => {
  return axiosInstance.delete(`/appointment/deleteAppoint/${id}`);
};

