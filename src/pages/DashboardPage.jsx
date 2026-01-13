import React, { useEffect, useState } from "react";
import {
  FaSignOutAlt,
  FaUsers,
  FaPlus,
  FaUserMd,
  FaCalendarAlt,
  FaUser
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { getLoggedUser } from "../api/userAPI";
import Profile from "../components/Profile";
import Appointments from "../components/Appoinments";
import CreateAppointment from "../components/CreateAppoinment";
import DoctorsList from "../components/DoctorList";
import UsersList from "../components/UserList";
import DoctorAppointments from "../components/DoctorAppointments";
import ApplyDoctor from "../components/ApplyDoctor";

const DashboardPage = () => {
  const [user, setUser] = useState(null);
  const [activePage, setActivePage] = useState("profile");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/", { replace: true });
  };

  const fetchUser = async () => {
    try {
      const res = await getLoggedUser();
      if (res.data.success) setUser(res.data.user);
    } catch {
      handleLogout();
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  
  const renderContent = () => {
    if (!user) return null;

    switch (activePage) {
      case "profile":
        return <Profile />;

      case "appointments":
        return <Appointments />;

      case "doctorAppointments":
        return <DoctorAppointments />;

      case "create-appointment":
        return <CreateAppointment />;

      case "doctors":
        return <DoctorsList />;

      case "users":
        return <UsersList />;

      case "apply-doctor":
        return <ApplyDoctor />;

      default:
        return null;
    }
  };


  const renderMenu = () => {
    if (!user) return null;

    if (user.role === "Admin") {
      return (
        <>
          <MenuBtn active={activePage === "profile"} icon={<FaUser />} label="Profile" onClick={() => setActivePage("profile")} />
          <MenuBtn active={activePage === "appointments"} icon={<FaCalendarAlt />} label="Appointments" onClick={() => setActivePage("appointments")} />
          <MenuBtn active={activePage === "doctors"} icon={<FaUserMd />} label="Doctors" onClick={() => setActivePage("doctors")} />
          <MenuBtn active={activePage === "users"} icon={<FaUsers />} label="Users" onClick={() => setActivePage("users")} />
          <MenuBtn active={activePage === "create-appointment"} icon={<FaPlus />} label="Create Appointment" onClick={() => setActivePage("create-appointment")} />
        </>
      );
    }

    if (user.role === "Doctor") {
      return (
        <>
          <MenuBtn active={activePage === "profile"} icon={<FaUser />} label="Profile" onClick={() => setActivePage("profile")} />
          <MenuBtn active={activePage === "doctorAppointments"} icon={<FaCalendarAlt />} label="Appointments" onClick={() => setActivePage("doctorAppointments")} />
        </>
      );
    }

    return (
      <>
        <MenuBtn active={activePage === "profile"} icon={<FaUser />} label="Profile" onClick={() => setActivePage("profile")} />
        <MenuBtn active={activePage === "create-appointment"} icon={<FaPlus />} label="Create Appointment" onClick={() => setActivePage("create-appointment")} />
        <MenuBtn active={activePage === "appointments"} icon={<FaCalendarAlt />} label="Appointments" onClick={() => setActivePage("appointments")} />
        <MenuBtn active={activePage === "apply-doctor"} icon={<FaUserMd />} label="Apply Doctor" onClick={() => setActivePage("apply-doctor")} />
      </>
    );
  };

  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      
      <div
        className="p-3 text-white"
        style={{ width: 240, background: "#1f2937" }}
      >
        <div className="text-center mb-4">
          <div className="fw-bold">{user?.name}</div>
          <small className="text-muted">{user?.role}</small>
        </div>

        <ul className="nav flex-column">
          {renderMenu()}
        </ul>

        <div className="mt-auto pt-4">
          <button className="btn btn-outline-danger w-100" onClick={handleLogout}>
            <FaSignOutAlt className="me-2" />
            Logout
          </button>
        </div>
      </div>
      <div className="flex-grow-1 bg-light">
        <div className="px-4 pt-4">
          {renderContent()}
        </div>
      </div>

    </div>
  );
};
const MenuBtn = ({ label, icon, onClick, active }) => (
  <li className="mb-2">
    <button
      onClick={onClick}
      className={`btn w-100 text-start ${
        active ? "btn-primary" : "btn-outline-light"
      }`}
    >
      {icon && <span className="me-2">{icon}</span>}
      {label}
    </button>
  </li>
);

export default DashboardPage;
