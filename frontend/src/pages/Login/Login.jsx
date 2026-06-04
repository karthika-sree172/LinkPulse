import { useState } from "react";
import {
  useNavigate,
  Link,
} from "react-router-dom";

import "./Login.css";
import { loginUser } from "../../services/authService";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    try {
      setLoading(true);

      const data = await loginUser(
        email,
        password
      );

      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      navigate("/dashboard");
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <div className="logo-circle">
            ⚡
          </div>

          <h1>LinkPulse</h1>

          <p>
            Smart URL Management &
            Analytics Platform
          </p>
        </div>

        <form
          className="login-form"
          onSubmit={handleSubmit}
        >
          <div className="form-group">
            <label>
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
              required
            />
          </div>

          <div className="form-group">
            <label>
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              required
            />
          </div>

          {error && (
            <p
              style={{
                color: "#dc2626",
                fontSize: "14px",
                marginBottom:
                  "10px",
              }}
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading
              ? "Signing In..."
              : "Sign In"}
          </button>
        </form>

        <div className="login-footer">
          <p
            style={{
              marginBottom:
                "12px",
            }}
          >
            Welcome back to
            LinkPulse
          </p>

          <p>
            New to LinkPulse?{" "}
            <Link
              to="/register"
              style={{
                color:
                  "#43A047",
                fontWeight:
                  "600",
                textDecoration:
                  "none",
              }}
            >
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;