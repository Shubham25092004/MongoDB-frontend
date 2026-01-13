import React, { useEffect, useState } from "react";
import { getDoctorList } from "../api/userAPI";
import { saveAppointment } from "../api/appointmentAPI";

const CreateAppointment = () => {
  const [doctors, setDoctors] = useState([]);
  const [dateTime, setDateTime] = useState("");
  const [doctorId, setDoctorId] = useState("");

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await getDoctorList();
      if (res.data.success && Array.isArray(res.data.users)) {
        setDoctors(res.data.users);
      } else {
        setDoctors([]);
      }
    } catch {
      setDoctors([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!dateTime || !doctorId) {
      alert("Please select date & doctor");
      return;
    }

    try {
      const res = await saveAppointment({ dateTime, doctorId });
      if (res.data.success) {
        alert("Appointment created successfully");
        setDateTime("");
        setDoctorId("");
      }
    } catch {
      alert("Failed to create appointment");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">

          <div
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "6px",
              border: "1px solid #e5e7eb"
            }}
          >
            <h5 className="mb-4" style={{ color: "#111827" }}>
              Create Appointment
            </h5>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label text-muted">
                  Date & Time
                </label>
                <input
                  type="datetime-local"
                  className="form-control"
                  value={dateTime}
                  onChange={(e) => setDateTime(e.target.value)}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label text-muted">
                  Doctor
                </label>
                <select
                  className="form-select"
                  value={doctorId}
                  onChange={(e) => setDoctorId(e.target.value)}
                  required
                >
                  <option value="">Select Doctor</option>
                  {doctors.map((doc) => (
                    <option key={doc._id} value={doc._id}>
                      {doc.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="btn w-100"
                style={{
                  background: "#16a34a",
                  color: "#fff"
                }}
              >
                Create Appointment
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CreateAppointment;
