import { useContext } from "react";
import { AdminContext } from "../context/AdminContext";
import { DoctorContext } from "../context/DoctorContext";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";

const Sidebar = () => {
  const { aToken } = useContext(AdminContext);
  const { dtoken } = useContext(DoctorContext);

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 py-3 md:px-9 md:min-w-72 cursor-pointer ${
      isActive ? "bg-[#F2F3FF] border-r-4 border-[#6271FF]" : ""
    }`;

  return (
    <div className="min-h-screen bg-white border-r border-gray-200">
      {aToken ? (
        <ul className="text-[#515151] mt-5">
          <li>
            <NavLink to="/admin-dashboard" className={linkClass}>
              <img src={assets.home_icon} alt="Dashboard" />
              <p className="hidden md:block">Dashboard</p>
            </NavLink>
          </li>
          <li>
            <NavLink to="/all-appointments" className={linkClass}>
              <img src={assets.appointment_icon} alt="Appointments" />
              <p className="hidden md:block">Appointments</p>
            </NavLink>
          </li>
          <li>
            <NavLink to="/add-doctor" className={linkClass}>
              <img src={assets.add_icon} alt="Add Doctor" />
              <p className="hidden md:block">Add Doctor</p>
            </NavLink>
          </li>
          <li>
            <NavLink to="/doctor-list" className={linkClass}>
              <img src={assets.people_icon} alt="Doctor List" />
              <p className="hidden md:block">Doctor List</p>
            </NavLink>
          </li>
        </ul>
      ) : dtoken ? (
        <ul className="text-[#515151] mt-5">
          <li>
            <NavLink to="/doctor-dashboard" className={linkClass}>
              <img src={assets.home_icon} alt="Dashboard" />
              <p className="hidden md:block">Dashboard</p>
            </NavLink>
          </li>
          <li>
            <NavLink to="/doctor-appointments" className={linkClass}>
              <img src={assets.appointment_icon} alt="Appointments" />
              <p className="hidden md:block">Appointments</p>
            </NavLink>
          </li>
          <li>
            <NavLink to="/doctor-profile" className={linkClass}>
              <img src={assets.people_icon} alt="Profile" />
              <p className="hidden md:block">Profile</p>
            </NavLink>
          </li>
        </ul>
      ) : null}
    </div>
  );
};

export default Sidebar;
