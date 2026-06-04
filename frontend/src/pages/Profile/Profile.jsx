import { useEffect, useState } from "react";
import PageHeader from "../../components/PageHeader/PageHeader";
import { getDashboardSummary } from "../../services/urlService";

const Profile = () => {
  const [summary, setSummary] = useState({
    totalUrls: 0,
    totalClicks: 0,
  });

  const [isEditing, setIsEditing] =
    useState(false);

  const [user, setUser] = useState(() => {
    return JSON.parse(
      localStorage.getItem("user")
    );
  });

  const [editName, setEditName] =
    useState("");

  const [editEmail, setEditEmail] =
    useState("");

  useEffect(() => {
    fetchProfileData();
  }, []);

  const fetchProfileData = async () => {
    try {
      const response =
        await getDashboardSummary();

      setSummary({
        totalUrls:
          response.summary?.totalUrls || 0,
        totalClicks:
          response.summary?.totalClicks || 0,
      });
    } catch (error) {
      console.error(error);
    }
  };

  const openEditModal = () => {
    setEditName(user?.name || "");
    setEditEmail(user?.email || "");
    setIsEditing(true);
  };

  const saveProfile = () => {
    const updatedUser = {
      ...user,
      name: editName,
      email: editEmail,
    };

    localStorage.setItem(
      "user",
      JSON.stringify(updatedUser)
    );

    setUser(updatedUser);

    setIsEditing(false);

    alert(
      "Profile updated successfully!"
    );
  };

  const avatarLetter =
    user?.name?.charAt(0)?.toUpperCase() ||
    "U";

  return (
    <>
      <div>
        <PageHeader
          title="Profile"
          subtitle="View and manage your profile information."
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "320px 1fr",
            gap: "24px",
          }}
        >
          {/* Left Card */}
          <div
            style={{
              background: "#fff",
              borderRadius: "16px",
              padding: "24px",
              border:
                "1px solid #e5e7eb",
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: "90px",
                height: "90px",
                borderRadius: "50%",
                background: "#dcfce7",
                color: "#16a34a",
                display: "flex",
                alignItems: "center",
                justifyContent:
                  "center",
                margin:
                  "0 auto 20px",
                fontSize: "32px",
                fontWeight: "700",
              }}
            >
              {avatarLetter}
            </div>

            <h2>{user?.name}</h2>

            <p
              style={{
                color: "#6b7280",
              }}
            >
              {user?.email}
            </p>

            <p
              style={{
                color: "#6b7280",
                fontSize: "14px",
              }}
            >
              LinkPulse Member
            </p>

            <button
              onClick={
                openEditModal
              }
              style={{
                background:
                  "#43A047",
                color: "#fff",
                border: "none",
                borderRadius:
                  "8px",
                padding:
                  "10px 18px",
                cursor: "pointer",
                fontWeight:
                  "600",
                marginTop:
                  "10px",
              }}
            >
              Edit Profile
            </button>
          </div>

          {/* Right Card */}
          <div
            style={{
              background: "#fff",
              borderRadius: "16px",
              padding: "24px",
              border:
                "1px solid #e5e7eb",
            }}
          >
            <h3
              style={{
                marginBottom:
                  "24px",
              }}
            >
              Overview
            </h3>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(2,1fr)",
                gap: "20px",
              }}
            >
              <div>
                <span
                  style={{
                    color:
                      "#6b7280",
                  }}
                >
                  Total URLs Created
                </span>

                <h2>
                  {
                    summary.totalUrls
                  }
                </h2>
              </div>

              <div>
                <span
                  style={{
                    color:
                      "#6b7280",
                  }}
                >
                  Total Clicks
                </span>

                <h2>
                  {
                    summary.totalClicks
                  }
                </h2>
              </div>

              <div>
                <span
                  style={{
                    color:
                      "#6b7280",
                  }}
                >
                  Account Type
                </span>

                <h4>
                  Free Plan
                </h4>
              </div>

              <div>
                <span
                  style={{
                    color:
                      "#6b7280",
                  }}
                >
                  User ID
                </span>

                <h4>
                  {user?.id?.slice(
                    0,
                    8
                  )}
                  ...
                </h4>
              </div>

              <div>
                <span
                  style={{
                    color:
                      "#6b7280",
                  }}
                >
                  Name
                </span>

                <h4>
                  {user?.name}
                </h4>
              </div>

              <div>
                <span
                  style={{
                    color:
                      "#6b7280",
                  }}
                >
                  Email
                </span>

                <h4>
                  {user?.email}
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isEditing && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background:
              "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems:
              "center",
            justifyContent:
              "center",
            zIndex: 999,
          }}
        >
          <div
            style={{
              background:
                "#ffffff",
              padding: "24px",
              borderRadius:
                "16px",
              width: "400px",
            }}
          >
            <h3>
              Edit Profile
            </h3>

            <div
              style={{
                marginTop:
                  "16px",
              }}
            >
              <label>
                Name
              </label>

              <input
                type="text"
                value={editName}
                onChange={(e) =>
                  setEditName(
                    e.target.value
                  )
                }
                style={{
                  width: "100%",
                  padding:
                    "10px",
                  marginTop:
                    "6px",
                  marginBottom:
                    "12px",
                }}
              />

              <label>
                Email
              </label>

              <input
                type="email"
                value={editEmail}
                onChange={(e) =>
                  setEditEmail(
                    e.target.value
                  )
                }
                style={{
                  width: "100%",
                  padding:
                    "10px",
                  marginTop:
                    "6px",
                }}
              />
            </div>

            <div
              style={{
                display:
                  "flex",
                gap: "10px",
                marginTop:
                  "20px",
              }}
            >
              <button
                onClick={
                  saveProfile
                }
                style={{
                  flex: 1,
                  background:
                    "#43A047",
                  color:
                    "#fff",
                  border:
                    "none",
                  padding:
                    "10px",
                  borderRadius:
                    "8px",
                  cursor:
                    "pointer",
                }}
              >
                Save
              </button>

              <button
                onClick={() =>
                  setIsEditing(
                    false
                  )
                }
                style={{
                  flex: 1,
                  padding:
                    "10px",
                  borderRadius:
                    "8px",
                  cursor:
                    "pointer",
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Profile;