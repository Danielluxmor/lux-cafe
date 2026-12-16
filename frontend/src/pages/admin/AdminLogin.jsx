import "./AdminLogin.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Lock,
  User,
  Eye,
  EyeOff,
  Coffee,
  ShieldCheck,
  ClipboardList,
  Users,
  ChartNoAxesCombined,
} from "lucide-react";

import authService from "../../services/authService";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      await authService.login(username, password, "ADMIN");

      // Login successful
      navigate("/admin/dashboard", { replace: true });

    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        "Login failed. Please check your credentials.";

      setError(message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <main className="admin-login-container">

        {/* LEFT SIDE */}
        <section className="admin-visual-panel">

          {/* BRAND LOGO */}
          <div className="admin-brand">
            <div className="admin-brand-icon">
              <Coffee size={27} />
            </div>

            <span>
              LUX <strong>CAFE</strong>
            </span>
          </div>

          <div className="admin-visual-content">
            <span className="admin-tag">
              <ShieldCheck size={15} />
              ADMIN CONTROL CENTER
            </span>

            <h1>
              Welcome to
              <br />
              <span>Lux Cafe</span>
            </h1>

            <p>
              Your central workspace to manage cafe operations,
              orders, employees and business performance.
            </p>

            <div className="admin-coffee-art">
              <div className="admin-art-circle"></div>
              <div className="admin-art-ring"></div>

              <Coffee size={115} strokeWidth={1.1} />

              <span className="admin-art-caption">
                BREW • SERVE • MANAGE
              </span>
            </div>

            <div className="admin-visual-features">
              <div>
                <ClipboardList size={18} />
                <span>Orders</span>
              </div>

              <div>
                <Users size={18} />
                <span>Employees</span>
              </div>

              <div>
                <ChartNoAxesCombined size={18} />
                <span>Analytics</span>
              </div>
            </div>
          </div>

          <div className="admin-visual-footer">
            <span>© 2026 Lux Cafe</span>
            <span>Admin Management Portal</span>
          </div>
        </section>

        {/* RIGHT SIDE */}
        <section className="admin-form-panel">
          <form
            className="admin-login-form"
            onSubmit={handleSubmit}
          >

            <div className="admin-login-icon">
              <Lock size={30} />
            </div>

            <div className="admin-login-heading">
              <h2>Welcome Admin</h2>
              <p>Login to access your admin dashboard</p>
            </div>

            {/* EMAIL */}
            <div className="admin-floating-field">
              <label htmlFor="admin-username">
                Email Address
              </label>

              <div className="admin-input-wrapper">
                <User size={19} />

                <input
                  id="admin-username"
                  type="email"
                  placeholder=" "
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className="admin-floating-field">
              <label htmlFor="admin-password">
                Password
              </label>

              <div className="admin-input-wrapper">
                <Lock size={19} />

                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  placeholder=" "
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="admin-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* ERROR MESSAGE */}
            {error && (
              <div
                className="admin-login-error"
                role="alert"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              className="admin-login-button"
              disabled={loading}
            >
              {loading ? "LOGGING IN..." : "LOGIN"}
            </button>

            <div className="admin-login-divider">
              <span></span>
              <small>SECURE ADMIN ACCESS</small>
              <span></span>
            </div>

            <div className="admin-security-note">
              <ShieldCheck size={16} />
              Authorized personnel only
            </div>

          </form>

          <div className="admin-form-footer">
            LUX CAFE • ADMIN PORTAL
          </div>
        </section>

      </main>
    </div>
  );
}