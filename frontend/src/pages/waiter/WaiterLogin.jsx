
import "./WaiterLogin.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  User,
  IdCard,
  Coffee,
  ClipboardList,
  Users,
  Receipt,
  ShieldCheck,
} from "lucide-react";

export default function WaiterLogin() {
  const [isRegister, setIsRegister] = useState(false);

  const [fullName, setFullName] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const navigate = useNavigate();

  const showMessage = (text, type) => {
    setMessage(text);
    setMessageType(type);
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      showMessage("Passwords do not match.", "error");
      return;
    }

    const employees = JSON.parse(
      localStorage.getItem("waiterEmployees") || "[]"
    );

    const alreadyExists = employees.some(
      (employee) =>
        employee.email.toLowerCase() === email.trim().toLowerCase() ||
        employee.employeeId.toLowerCase() === employeeId.trim().toLowerCase()
    );

    if (alreadyExists) {
      showMessage("Email or Employee ID already registered.", "error");
      return;
    }

    employees.push({
      fullName: fullName.trim(),
      employeeId: employeeId.trim(),
      email: email.trim().toLowerCase(),
      password,
    });

    localStorage.setItem("waiterEmployees", JSON.stringify(employees));

    setFullName("");
    setEmployeeId("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setIsRegister(false);

    showMessage("Registration successful! Please login.", "success");
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const employees = JSON.parse(
      localStorage.getItem("waiterEmployees") || "[]"
    );

    const employee = employees.find(
      (item) =>
        item.email === email.trim().toLowerCase() &&
        item.password === password
    );

    if (!employee) {
      showMessage("Invalid email or password. Please register first.", "error");
      return;
    }

    localStorage.setItem(
      "loggedInWaiter",
      JSON.stringify({
        fullName: employee.fullName,
        employeeId: employee.employeeId,
        email: employee.email,
      })
    );

    navigate("/waiter/dashboard");
  };

  const switchMode = () => {
    setIsRegister(!isRegister);
    setMessage("");
    setMessageType("");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="waiter-login-page">
      <div className="waiter-login-container">

        {/* LEFT VISUAL PANEL */}
        <section className="waiter-visual-panel">
          <div className="waiter-brand">
            <div className="waiter-brand-icon">
              <Coffee size={27} />
            </div>
            <span>LUX <strong>CAFE</strong></span>
          </div>

          <div className="waiter-visual-content">
            <span className="waiter-eyebrow">
              <span></span> WAITER CONTROL CENTER
            </span>

            <h1>
              Serve with
              <br />
              <span>Excellence.</span>
            </h1>

            <p>
              Manage tables, take customer orders and handle billing
              smoothly with your Lux Cafe waiter workspace.
            </p>

            <div className="waiter-illustration">
              <div className="waiter-illustration-circle">
                <Coffee size={76} strokeWidth={1.2} />
              </div>
              <div className="waiter-floating-icon waiter-float-one">
                <ClipboardList size={23} />
              </div>
              <div className="waiter-floating-icon waiter-float-two">
                <Receipt size={22} />
              </div>
              <div className="waiter-floating-icon waiter-float-three">
                <Users size={22} />
              </div>
            </div>

            <div className="waiter-feature-list">
              <div>
                <ClipboardList size={17} />
                <span>Order Management</span>
              </div>
              <div>
                <Users size={17} />
                <span>Table Management</span>
              </div>
              <div>
                <Receipt size={17} />
                <span>Quick Billing</span>
              </div>
            </div>
          </div>

          <div className="waiter-visual-footer">
            <ShieldCheck size={16} />
            <span>Lux Cafe Staff Portal</span>
          </div>
        </section>

        {/* RIGHT FORM PANEL */}
        <section className="waiter-form-panel">
          <div className="waiter-form-heading">
            <div className="waiter-form-icon">
              {isRegister ? <User size={25} /> : <Lock size={25} />}
            </div>

            <span className="waiter-form-subtitle">
              {isRegister ? "JOIN OUR TEAM" : "STAFF ACCESS"}
            </span>

            <h2>
              {isRegister ? "Create Account" : "Welcome Back"}
            </h2>

            <p>
              {isRegister
                ? "Register your waiter account to get started."
                : "Login to access your waiter dashboard."}
            </p>
          </div>

          {message && (
            <div className={`waiter-message ${messageType}`}>
              {message}
            </div>
          )}

          <form
            className="waiter-auth-form"
            onSubmit={isRegister ? handleRegister : handleLogin}
          >
            {isRegister && (
              <>
                <div className="waiter-floating-field">
                  <User size={17} />
                  <input
                    type="text"
                    placeholder=" "
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                  <label>Full Name</label>
                </div>

                <div className="waiter-floating-field">
                  <IdCard size={17} />
                  <input
                    type="text"
                    placeholder=" "
                    value={employeeId}
                    onChange={(e) => setEmployeeId(e.target.value)}
                    required
                  />
                  <label>Employee ID</label>
                </div>
              </>
            )}

            <div className="waiter-floating-field">
              <Mail size={17} />
              <input
                type="email"
                placeholder=" "
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <label>Email Address</label>
            </div>

            <div className="waiter-floating-field">
              <Lock size={17} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder=" "
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <label>Password</label>

              <button
                type="button"
                className="waiter-eye-button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {isRegister && (
              <div className="waiter-floating-field">
                <Lock size={17} />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder=" "
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
                <label>Confirm Password</label>

                <button
                  type="button"
                  className="waiter-eye-button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            )}

            <button type="submit" className="waiter-submit-button">
              {isRegister ? "CREATE ACCOUNT" : "LOGIN TO DASHBOARD"}
            </button>
          </form>

          <div className="waiter-auth-switch">
            {isRegister
              ? "Already have an account?"
              : "New to Lux Cafe?"}

            <button type="button" onClick={switchMode}>
              {isRegister ? "Login" : "Register"}
            </button>
          </div>

          <div className="waiter-secure-note">
            <ShieldCheck size={15} />
            <span>Lux Cafe Waiter Portal</span>
          </div>
        </section>

      </div>
    </div>
  );
}
