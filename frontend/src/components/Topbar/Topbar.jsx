import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiBell,
  FiChevronDown,
  FiUser,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";

const Topbar = () => {
  const navigate = useNavigate();

  const [showMenu, setShowMenu] =
    useState(false);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <header className="topbar">
      <div />

      <div className="topbar-right">
        <button className="notification-btn">
          <FiBell size={20} />
        </button>

        <div
          style={{
            position: "relative",
          }}
        >
          <div
            className="profile-dropdown"
            style={{
              cursor: "pointer",
            }}
            onClick={() =>
              setShowMenu(!showMenu)
            }
          >
            <div className="profile-avatar">
              {user?.name
                ? user.name
                    .charAt(0)
                    .toUpperCase()
                : "U"}
            </div>

            <span>
              {user?.name || "User"}
            </span>

            <FiChevronDown size={16} />
          </div>

          {showMenu && (
            <div
              style={{
                position: "absolute",
                top: "55px",
                right: "0",
                width: "220px",
                background: "#fff",
                border:
                  "1px solid #e5e7eb",
                borderRadius: "12px",
                boxShadow:
                  "0 10px 30px rgba(0,0,0,0.08)",
                overflow: "hidden",
                zIndex: 999,
              }}
            >
              <div
                style={{
                  padding: "14px",
                  borderBottom:
                    "1px solid #f1f5f9",
                }}
              >
                <strong>
                  {user?.name}
                </strong>

                <p
                  style={{
                    margin: 0,
                    fontSize: "13px",
                    color: "#64748b",
                  }}
                >
                  {user?.email}
                </p>
              </div>

              <div
                style={{
                  padding: "12px 14px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
                onClick={() =>
                  navigate("/profile")
                }
              >
                <FiUser />
                Profile
              </div>

              <div
                style={{
                  padding: "12px 14px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
                onClick={() =>
                  navigate("/settings")
                }
              >
                <FiSettings />
                Settings
              </div>

              <div
                style={{
                  padding: "12px 14px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  color: "#dc2626",
                  borderTop:
                    "1px solid #f1f5f9",
                }}
                onClick={handleLogout}
              >
                <FiLogOut />
                Logout
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;