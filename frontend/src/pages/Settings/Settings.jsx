import { useState } from "react";
import PageHeader from "../../components/PageHeader/PageHeader";

const Settings = () => {
  const storedUser = JSON.parse(
    localStorage.getItem("user")
  );

  const storedSettings = JSON.parse(
    localStorage.getItem("settings")
  ) || {
    theme: "light",
    emailNotifications: true,
    analyticsAlerts: true,
    weeklyReports: true,
  };

  const [name, setName] = useState(
    storedUser?.name || ""
  );

  const [email, setEmail] = useState(
    storedUser?.email || ""
  );

  const [theme, setTheme] = useState(
    storedSettings.theme
  );

  const [
    emailNotifications,
    setEmailNotifications,
  ] = useState(
    storedSettings.emailNotifications
  );

  const [
    analyticsAlerts,
    setAnalyticsAlerts,
  ] = useState(
    storedSettings.analyticsAlerts
  );

  const [
    weeklyReports,
    setWeeklyReports,
  ] = useState(
    storedSettings.weeklyReports
  );

  const savePreferences = () => {
    const settings = {
      theme,
      emailNotifications,
      analyticsAlerts,
      weeklyReports,
    };

    localStorage.setItem(
      "settings",
      JSON.stringify(settings)
    );

    alert(
      "Preferences saved successfully!"
    );
  };

  const updateAccount = () => {
    const updatedUser = {
      ...storedUser,
      name,
      email,
    };

    localStorage.setItem(
      "user",
      JSON.stringify(updatedUser)
    );

    alert(
      "Account information updated!"
    );
  };

  return (
    <div>
      <PageHeader
        title="Settings"
        subtitle="Manage your account settings and preferences."
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "1fr 1fr",
          gap: "24px",
        }}
      >
        {/* Appearance */}

        <div
          style={{
            background: "#fff",
            border: "1px solid #e5e7eb",
            borderRadius: "16px",
            padding: "24px",
          }}
        >
          <h3>Appearance</h3>

          <div
            style={{
              marginTop: "20px",
            }}
          >
            <label>
              <input
                type="radio"
                checked={
                  theme === "light"
                }
                onChange={() =>
                  setTheme(
                    "light"
                  )
                }
              />{" "}
              Light Theme
            </label>
          </div>

          <div
            style={{
              marginTop: "12px",
            }}
          >
            <label>
              <input
                type="radio"
                checked={
                  theme ===
                  "green"
                }
                onChange={() =>
                  setTheme(
                    "green"
                  )
                }
              />{" "}
              Soft Green Theme
            </label>
          </div>

          <button
            onClick={
              savePreferences
            }
            style={{
              marginTop: "24px",
              background:
                "#43A047",
              color: "#fff",
              border: "none",
              padding:
                "10px 18px",
              borderRadius:
                "8px",
              cursor:
                "pointer",
            }}
          >
            Save Preferences
          </button>
        </div>

        {/* Account */}

        <div
          style={{
            background: "#fff",
            border: "1px solid #e5e7eb",
            borderRadius: "16px",
            padding: "24px",
          }}
        >
          <h3>
            Account Information
          </h3>

          <input
            type="text"
            value={name}
            onChange={(e) =>
              setName(
                e.target.value
              )
            }
            placeholder="Name"
            style={{
              width: "100%",
              marginTop: "16px",
              padding: "10px",
            }}
          />

          <input
            type="email"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            placeholder="Email"
            style={{
              width: "100%",
              marginTop: "12px",
              padding: "10px",
            }}
          />

          <button
            onClick={
              updateAccount
            }
            style={{
              marginTop: "20px",
              background:
                "#43A047",
              color: "#fff",
              border: "none",
              padding:
                "10px 18px",
              borderRadius:
                "8px",
              cursor:
                "pointer",
            }}
          >
            Update Information
          </button>
        </div>

        {/* Preferences */}

        <div
          style={{
            background: "#fff",
            border: "1px solid #e5e7eb",
            borderRadius: "16px",
            padding: "24px",
          }}
        >
          <h3>Preferences</h3>

          <div
            style={{
              marginTop: "20px",
            }}
          >
            <label>
              <input
                type="checkbox"
                checked={
                  emailNotifications
                }
                onChange={() =>
                  setEmailNotifications(
                    !emailNotifications
                  )
                }
              />{" "}
              Email Notifications
            </label>
          </div>

          <div
            style={{
              marginTop: "12px",
            }}
          >
            <label>
              <input
                type="checkbox"
                checked={
                  analyticsAlerts
                }
                onChange={() =>
                  setAnalyticsAlerts(
                    !analyticsAlerts
                  )
                }
              />{" "}
              Analytics Alerts
            </label>
          </div>

          <div
            style={{
              marginTop: "12px",
            }}
          >
            <label>
              <input
                type="checkbox"
                checked={
                  weeklyReports
                }
                onChange={() =>
                  setWeeklyReports(
                    !weeklyReports
                  )
                }
              />{" "}
              Weekly Reports
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;