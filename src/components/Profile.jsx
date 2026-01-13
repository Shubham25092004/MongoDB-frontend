import React, { useEffect, useState } from "react";
import { getLoggedUser, uploadProfileImage } from "../api/userAPI";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await getLoggedUser();
      if (res.data.success) setUser(res.data.user);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleUpload = async () => {
    if (!image) return alert("Select an image first");

    const formData = new FormData();
    formData.append("userImage", image);

    try {
      setUploading(true);
      await uploadProfileImage(formData);
      alert("Profile image updated");
      setImage(null);
      setPreview(null);
      fetchUser();
    } catch (err) {
      alert("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  if (loading)
    return (
      <div className="d-flex flex-column align-items-center justify-content-center" style={{ minHeight: "60vh" }}>
        <div className="spinner-border text-primary mb-3" />
        <p className="text-muted mb-0">Loading your profile...</p>
      </div>
    );

  if (!user)
    return (
      <div className="container mt-5">
        <div className="alert alert-danger text-center shadow-sm">
          Profile not found
        </div>
      </div>
    );

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{ background: "linear-gradient(135deg, #e0f2fe, #f5f3ff)" }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-5 col-md-7">

            <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
              
              <div
                className="w-100"
                style={{
                  height: 120,
                  background:
                    "linear-gradient(135deg, #2563eb, #7c3aed, #ec4899)",
                }}
              />

              <div className="card-body text-center pt-0">
               
                <div className="position-relative d-inline-block" style={{ marginTop: -65 }}>
                  <img
                    src={
                      preview ||
                      (user.imagePath
                        ? `http://localhost:7005${user.imagePath}`
                        : `https://ui-avatars.com/api/?name=${user.name}`)
                    }
                    alt="Profile"
                    className="rounded-circle border border-3 border-white shadow-sm"
                    style={{ width: 120, height: 120, objectFit: "cover" }}
                  />
                </div>

                
                <h4 className="mt-3 mb-0">{user.name}</h4>
                <span className="badge rounded-pill bg-primary-subtle text-primary px-3 py-2 mt-2">
                  {user.role}
                </span>

               
                <hr className="my-4" />

             
                <div className="text-start px-1 mb-3">
                  <h6 className="text-uppercase text-muted fw-semibold mb-3" style={{ fontSize: 12 }}>
                    Contact information
                  </h6>

                  <ProfileRow icon="bi-envelope" label="Email" value={user.email} />
                  <ProfileRow
                    icon="bi-telephone"
                    label="Contact"
                    value={user.contactNumber || "Not added"}
                  />
                  <ProfileRow
                    icon="bi-geo-alt"
                    label="Address"
                    value={user.address || "Not added"}
                  />
                </div>

                <hr className="my-3" />

                <div className="text-start">
                  <h6 className="text-uppercase text-muted fw-semibold mb-3" style={{ fontSize: 12 }}>
                    Profile photo
                  </h6>

                  {preview && (
                    <div className="d-flex align-items-center mb-3 p-2 rounded-3 bg-light">
                      <img
                        src={preview}
                        alt="Preview"
                        className="rounded-circle me-3"
                        style={{ width: 48, height: 48, objectFit: "cover" }}
                      />
                      <div>
                        <div className="small text-muted">New photo selected</div>
                        <div className="small">Click “Save photo” to update.</div>
                      </div>
                    </div>
                  )}

                  <div className="mb-2">
                    <label className="form-label small text-muted mb-1">
                      Choose a new profile picture
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      className="form-control form-control-sm"
                      onChange={handleFileChange}
                    />
                  </div>

                  <div className="d-flex gap-2 mt-3">
                    <button
                      type="button"
                      className="btn btn-outline-secondary flex-fill"
                      disabled={uploading || (!image && !preview)}
                      onClick={() => {
                        setImage(null);
                        setPreview(null);
                      }}
                    >
                      Cancel
                    </button>

                    <button
                      className="btn btn-primary flex-fill"
                      disabled={uploading}
                      onClick={handleUpload}
                    >
                      {uploading ? "Saving..." : "Save photo"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-center text-muted small mt-3 mb-0">
              Your profile details are visible only to authorized users of this application.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProfileRow = ({ icon, label, value }) => (
  <div className="d-flex align-items-start justify-content-between mb-2">
    <div className="d-flex align-items-center">
      {icon && <i className={`bi ${icon} text-primary me-2`}></i>}
      <span className="fw-semibold" style={{ fontSize: 14 }}>{label}</span>
    </div>
    <span className="text-muted text-end" style={{ fontSize: 14 }}>
      {value}
    </span>
  </div>
);

export default Profile;
