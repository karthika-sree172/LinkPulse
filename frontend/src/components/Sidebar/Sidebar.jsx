import { NavLink, useNavigate } from "react-router-dom";
import {
  FiHome,
  FiLink,
  FiBarChart2,
  FiGrid,
  FiUser,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: <FiHome /> },
    { name: "Create URL", path: "/create-url", icon: <FiLink /> },
    { name: "Analytics", path: "/analytics", icon: <FiBarChart2 /> },
    { name: "QR Center", path: "/qr-center", icon: <FiGrid /> },
    { name: "Profile", path: "/profile", icon: <FiUser /> },
    { name: "Settings", path: "/settings", icon: <FiSettings /> },
  ];

  return (
    <aside className="sidebar">
      <div>
        <div className="sidebar-logo">
          <span className="logo-icon">🔗</span>
          <h2>LinkPulse</h2>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {item.icon}
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <button
        className="logout-btn"
        onClick={handleLogout}
      >
        <FiLogOut />
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;