import axiosInstance from "./axiosInstance";

export const getDoctorsAPI = () => {
  return axiosInstance.get("/doc/getDoctors");
};

export const applyDoctor = (data) =>{
    return axiosInstance.post("/doc/apply",data)
}

export const updateDoctor = (data) => {
  return axiosInstance.patch("/doctor/updateDoctor", data);
};

export const getAllDoctors = () => {
  return axiosInstance.get("/doctor/getAllDoctors");
};

export const updateStatusDoctor = (docID,data) =>{
    return axiosInstance.patch(`/doc/docStatus/${docID}`,data)
}

export const deleteDoctor = (doctorId) => {
  return axiosInstance.delete(`/doctor/deleteDoctor/${doctorId}`);
};

export const appliedDodtorList = () =>{
    return axiosInstance.get('/doc/docApplyList')
};