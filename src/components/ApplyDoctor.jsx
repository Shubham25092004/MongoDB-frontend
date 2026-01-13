import React, { useEffect, useState } from "react";
import { applyDoctor } from "../api/doctorAPI";
import { getLoggedUser } from "../api/userAPI";
import { toast } from "react-toastify";

const ApplyDoctor = () => {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    specialist: "",
    fees: "",
  });
  const [loading, setLoading] = useState(false);

  const fetchUser = async () => {
    try {
      const res = await getLoggedUser();
      if (res.data.success) {
        setUser(res.data.user);
      }
    } catch {
      toast.error("Failed to load user info");
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.specialist || !formData.fees) {
      toast.warning("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      const res = await applyDoctor(formData);

      if (res.data.success) {
        toast.success("Doctor application  successfully");
        setFormData({ specialist: "", fees: "" });
      } else {
        toast.error(res.data.msg || "Application failed");
      }
    } catch (error) {
      toast.error(error?.response?.data?.msg || "Server error");
    } finally {
      setLoading(false);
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
              Apply as Doctor
            </h5>

            {user && (
              <div
                style={{
                  background: "#f9fafb",
                  padding: "12px",
                  borderRadius: "4px",
                  marginBottom: "18px",
                  border: "1px solid #e5e7eb"
                }}
              >
                <p className="mb-1">
                  <strong>Name:</strong> {user.name}
                </p>
                <p className="mb-0">
                  <strong>Email:</strong> {user.email}
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label text-muted">
                  Specialist
                </label>
                <input
                  type="text"
                  name="specialist"
                  className="form-control"
                  value={formData.specialist}
                  onChange={handleChange}
                  placeholder="Cardiologist"
                />
              </div>

              <div className="mb-4">
                <label className="form-label text-muted">
                  Consultation Fees
                </label>
                <input
                  type="number"
                  name="fees"
                  className="form-control"
                  value={formData.fees}
                  onChange={handleChange}
                  placeholder="Fees"
                />
              </div>

              <button
                type="submit"
                className="btn w-100"
                style={{
                  background: "#16a34a",
                  color: "#fff"
                }}
                disabled={loading}
              >
                {loading ? "Applying..." : "Apply Doctor"}
              </button>
            </form>

          </div>

        </div>
      </div>
    </div>
  );
};

export default ApplyDoctor;
