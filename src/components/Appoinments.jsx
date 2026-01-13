import React, { useEffect, useState } from "react";
import {
  getAppointmentsByUser,
  deleteAppointment,
  updateAppointment,
} from "../api/appointmentAPI";
import { getDoctorList } from "../api/userAPI";

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [editData, setEditData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [toast, setToast] = useState({
    show: false,
    msg: "",
    type: "success",
  });

  useEffect(() => {
    fetchAppointments();
    fetchDoctors();
  }, []);

  // ================= FETCH APPOINTMENTS =================
  const fetchAppointments = async () => {
    try {
      const res = await getAppointmentsByUser();
      if (res.data.success) {
        setAppointments(res.data.appointments);
      }
    } catch (err) {
      showToast("Failed to load appointments ❌", "danger");
    } finally {
      setLoading(false);
    }
  };

  // ================= FETCH DOCTORS =================
  const fetchDoctors = async () => {
    try {
      const res = await getDoctorList();
      if (res.data.success) {
        setDoctors(res.data.users);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // ================= TOAST =================
  const showToast = (msg, type = "success") => {
    setToast({ show: true, msg, type });
    setTimeout(() => {
      setToast({ show: false, msg: "", type: "success" });
    }, 3000);
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    try {
      const res = await deleteAppointment(id);
      if (res.data.success) {
        showToast("Appointment deleted successfully ✅");
        fetchAppointments();
      } else {
        showToast("Delete failed ❌", "danger");
      }
    } catch (err) {
      showToast("Server error ❌", "danger");
    }
  };

  // ================= UPDATE =================
  const handleUpdate = async () => {
    if (!editData.dateTime || !editData.doctorId) {
      showToast("All fields required ❗", "danger");
      return;
    }

    try {
      const res = await updateAppointment(editData._id, {
        dateTime: editData.dateTime,
        doctorId: editData.doctorId,
      });

      if (res.data.success) {
        showToast("Appointment updated successfully ✅");
        setEditData(null);
        fetchAppointments();
      } else {
        showToast("Update failed ❌", "danger");
      }
    } catch (err) {
      showToast("Server error ❌", "danger");
    }
  };

  // ================= DATE FORMAT =================
  const toLocalDateTime = (dt) => {
    const d = new Date(dt);
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 16);
  };

  if (loading) return <p>Loading appointments...</p>;

  return (
    <div className="container mt-4">
      <h4 className="mb-3">📅 My Appointments</h4>

      {/* ================= EDIT SMALL CARD ================= */}
      {editData && (
        <div
          className="card shadow-sm p-3 mb-4"
          style={{ maxWidth: "500px" }}
        >
          <h6 className="mb-3 text-primary">✏️ Edit Appointment</h6>

          <input
            type="datetime-local"
            className="form-control mb-2"
            value={toLocalDateTime(editData.dateTime)}
            onChange={(e) =>
              setEditData({ ...editData, dateTime: e.target.value })
            }
          />

          <select
            className="form-select mb-3"
            value={editData.doctorId}
            onChange={(e) =>
              setEditData({ ...editData, doctorId: e.target.value })
            }
          >
            <option value="">Select Doctor</option>
            {doctors.map((doc) => (
              <option key={doc._id} value={doc._id}>
                {doc.name}
              </option>
            ))}
          </select>

          <div className="d-flex gap-2">
            <button className="btn btn-success btn-sm" onClick={handleUpdate}>
              Update
            </button>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setEditData(null)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* ================= TABLE ================= */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Date & Time</th>
            <th>Doctor</th>
            <th>Status</th>
            <th style={{ width: "150px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {appointments.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center">
                No appointments found
              </td>
            </tr>
          ) : (
            appointments.map((app) => (
              <tr key={app._id}>
                <td>{new Date(app.dateTime).toLocaleString()}</td>

                <td>
                  {doctors.find((d) => d._id === app.doctorId)?.name ||
                    "Doctor"}
                </td>

                <td>
                  <span
                    className={`badge ${
                      app.status === "Pending"
                        ? "bg-warning text-dark"
                        : app.status === "Accepted"
                        ? "bg-success"
                        : app.status === "Completed"
                        ? "bg-primary"
                        : "bg-danger"
                    }`}
                  >
                    {app.status}
                  </span>
                </td>

                <td>
                  <button
                    className="btn btn-sm btn-warning me-2"
                    onClick={() => setEditData(app)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(app._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* ================= TOAST ================= */}
      {toast.show && (
        <div
          className="toast show position-fixed bottom-0 end-0 m-3"
          style={{ zIndex: 9999 }}
        >
          <div
            className={`toast-body text-white bg-${
              toast.type === "danger" ? "danger" : "success"
            }`}
          >
            {toast.msg}
          </div>
        </div>
      )}
    </div>
  );
};

export default Appointments;
