import React, { useEffect, useState } from "react";
import {
  showAppointmentsOfDoctor,
  updateAppointmentStatus,
} from "../api/appointmentAPI";

const DoctorAppointments = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    const res = await showAppointmentsOfDoctor();
    if (res.data.success) setAppointments(res.data.appointments);
  };

  const updateStatus = async (id, status) => {
    const res = await updateAppointmentStatus(id, status);
    if (res.data.success) fetchAppointments();
  };

  return (
    <div className="container mt-4">
      <h4 className="mb-3">Doctor Appointments</h4>

      {appointments.length === 0 ? (
        <div className="alert alert-info text-center">
          No appointments found
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Date & Time</th>
                <th>Status</th>
                <th style={{ width: "220px" }}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {appointments.map((app, index) => (
                <tr key={app._id}>
                  <td>{index + 1}</td>
                  <td>{new Date(app.dateTime).toLocaleString()}</td>

                  <td>
                    <span
                      className={`badge ${
                        app.status === "Pending"
                          ? "bg-warning text-dark"
                          : app.status === "Accepted"
                          ? "bg-primary"
                          : "bg-success"
                      }`}
                    >
                      {app.status}
                    </span>
                  </td>

                  <td>
                    {app.status === "Pending" && (
                      <>
                        <button
                          className="btn btn-sm btn-success me-2"
                          onClick={() =>
                            updateStatus(app._id, "Accepted")
                          }
                        >
                          Accept
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() =>
                            updateStatus(app._id, "Reject")
                          }
                        >
                          Reject
                        </button>
                      </>
                    )}

                    {app.status === "Accepted" && (
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() =>
                          updateStatus(app._id, "Completed")
                        }
                      >
                        Mark Completed
                      </button>
                    )}

                    {app.status === "Completed" && (
                      <span className="text-success fw-semibold">
                        Done
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default DoctorAppointments;
