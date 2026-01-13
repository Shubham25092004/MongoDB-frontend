import React, { useEffect, useState } from "react";
import {
  appliedDodtorList,
  updateStatusDoctor,
} from "../api/doctorAPI";
import { getDoctorList } from "../api/userAPI";
import { toast } from "react-toastify";

const DoctorsList = () => {
  const [pendingDoctors, setPendingDoctors] = useState([]);
  const [approvedDoctors, setApprovedDoctors] = useState([]);
  const [loading, setLoading] = useState(false);


  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const fetchPendingDoctors = async () => {
    try {
      const res = await appliedDodtorList();
      if (res.data.success) {
        setPendingDoctors(res.data.doc);
      }
    } catch (error) {
      toast.error("Failed to load pending doctors");
    }
  };

  const fetchApprovedDoctors = async () => {
    try {
      const res = await getDoctorList();
      if (res.data.success) {
      
        setApprovedDoctors(res.data.users || res.data.doc || []);
      }
    } catch (error) {
      toast.error("Failed to load approved doctors");
    }
  };

  useEffect(() => {
    fetchPendingDoctors();
    fetchApprovedDoctors();
  }, []);

  const handleStatusUpdate = async (docId, status) => {
    try {
      setLoading(true);
      const res = await updateStatusDoctor(docId, { status });
      if (res.data.success) {
        toast.success(res.data.msg);
        fetchPendingDoctors();
        fetchApprovedDoctors();
      }
    } catch (error) {
      toast.error("Status update failed");
    } finally {
      setLoading(false);
    }
  };

  const handleEditDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    setShowEditModal(true);
  };

 const handleDisableDoctor = async (doctorId) => {
  const confirmDisable = window.confirm(
    "Are you sure you want to disable this doctor?"
  );
  if (!confirmDisable) return;

  try {
    setLoading(true);

    const res = await updateStatusDoctor(doctorId, { status: "Reject" });

    if (res.data.success) {
      toast.success("Doctor disabled successfully");
      fetchApprovedDoctors();
    }
  } catch (error) {
    toast.error("Failed to disable doctor");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="container mt-4">
      <h3 className="mb-4 text-primary">Doctors Management</h3>
      <div className="card shadow mb-4">
        <div className="card-header bg-warning fw-bold">
          Pending Doctor Applications
        </div>
        <div className="card-body table-responsive">
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>#</th>
                <th>Doctor ID</th>
                <th>Specialist</th>
                <th>Fees</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingDoctors.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center text-muted">
                    No pending applications
                  </td>
                </tr>
              ) : (
                pendingDoctors.map((doc, i) => (
                  <tr key={doc._id}>
                    <td>{i + 1}</td>
                    <td>{doc.userID}</td>
                    <td>{doc.specialist}</td>
                    <td>₹ {doc.fees}</td>
                    <td>
                      <span className="badge bg-warning text-dark">
                        {doc.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-success btn-sm me-2"
                        disabled={loading}
                        onClick={() => handleStatusUpdate(doc._id, "Accept")}
                      >
                        Accept
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        disabled={loading}
                        onClick={() => handleStatusUpdate(doc._id, "Reject")}
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      <div className="card shadow">
        <div className="card-header bg-success text-white fw-bold">
          Approved Doctors
        </div>
        <div className="card-body table-responsive">
          <table className="table table-striped align-middle">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {approvedDoctors.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center text-muted">
                    No doctors found
                  </td>
                </tr>
              ) : (
                approvedDoctors.map((doc, i) => (
                  <tr key={doc._id}>
                    <td>{i + 1}</td>
                    <td>{doc.name}</td>
                    <td>{doc.email}</td>
                    <td>
                      <span className="badge bg-success">Accept</span>
                    </td>
                    <td>
                      <button
                        className="btn btn-outline-primary btn-sm me-2"
                        onClick={() => handleEditDoctor(doc)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => handleDisableDoctor(doc._id)}
                      >
                        Disable
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showEditModal && selectedDoctor && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-md">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Doctor</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowEditModal(false)}
                ></button>
              </div>

              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input
                    className="form-control"
                    value={selectedDoctor.name}
                    disabled
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    className="form-control"
                    value={selectedDoctor.email}
                    disabled
                  />
                </div>

                <p className="text-muted">
                  Backend edit API not connected yet
                </p>
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowEditModal(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorsList;
