
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChefHat,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  IdCard,
  Coffee,
  ClipboardList,
  Utensils,
  CookingPot,
  ShieldCheck,
  Flame,
} from "lucide-react";

import "./KitchenLogin.css";

function KitchenLogin() {
  const navigate = useNavigate();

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
      localStorage.getItem("kitchenEmployees") || "[]"
    );

    const alreadyExists = employees.some(
      (employee) =>
        employee.email.toLowerCase() === email.trim().toLowerCase() ||
        employee.employeeId.toLowerCase() ===
          employeeId.trim().toLowerCase()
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

    localStorage.setItem("kitchenEmployees", JSON.stringify(employees));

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
      localStorage.getItem("kitchenEmployees") || "[]"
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
      "loggedInKitchen",
      JSON.stringify({
        fullName: employee.fullName,
        employeeId: employee.employeeId,
        email: employee.email,
      })
    );

    navigate("/kitchen/orders");
  };

  const switchMode = () => {
    setIsRegister(!isRegister);
    setMessage("");
    setMessageType("");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="kitchen-login-page">
      <div className="kitchen-login-container">

        {/* LEFT VISUAL PANEL */}
        <section className="kitchen-visual-panel">
          <div className="kitchen-brand">
            <div className="kitchen-brand-icon">
              <Coffee size={27} />
            </div>
            <span>LUX <strong>CAFE</strong></span>
          </div>

          <div className="kitchen-visual-content">
            <span className="kitchen-eyebrow">
              <span></span> KITCHEN CONTROL CENTER
            </span>

            <h1>
              Craft with
              <br />
              <span>Passion.</span>
            </h1>

            <p>
              Manage incoming orders, prepare delicious food and
              coordinate kitchen operations smoothly with your
              Lux Cafe kitchen workspace.
            </p>

            <div className="kitchen-illustration">
              <div className="kitchen-illustration-circle">
                <ChefHat size={82} strokeWidth={1.2} />
              </div>

              <div className="kitchen-floating-icon kitchen-float-one">
                <ClipboardList size={23} />
              </div>

              <div className="kitchen-floating-icon kitchen-float-two">
                <Utensils size={22} />
              </div>

              <div className="kitchen-floating-icon kitchen-float-three">
                <Flame size={22} />
              </div>
            </div>

            <div className="kitchen-feature-list">
              <div>
                <ClipboardList size={17} />
                <span>Order Management</span>
              </div>

              <div>
                <CookingPot size={17} />
                <span>Food Preparation</span>
              </div>

              <div>
                <Utensils size={17} />
                <span>Kitchen Operations</span>
              </div>
            </div>
          </div>

          <div className="kitchen-visual-footer">
            <ShieldCheck size={16} />
            <span>Lux Cafe Kitchen Portal</span>
          </div>
        </section>

        {/* RIGHT FORM PANEL */}
        <section className="kitchen-form-panel">
          <div className="kitchen-form-heading">
            <div className="kitchen-form-icon">
              {isRegister ? <User size={25} /> : <ChefHat size={25} />}
            </div>

            <span className="kitchen-form-subtitle">
              {isRegister ? "JOIN OUR TEAM" : "STAFF ACCESS"}
            </span>

            <h2>
              {isRegister ? "Create Account" : "Welcome Back"}
            </h2>

            <p>
              {isRegister
                ? "Register your kitchen account to get started."
                : "Login to access your kitchen dashboard."}
            </p>
          </div>

          {message && (
            <div className={`kitchen-message ${messageType}`}>
              {message}
            </div>
          )}

          <form
            className="kitchen-auth-form"
            onSubmit={isRegister ? handleRegister : handleLogin}
          >
            {isRegister && (
              <>
                <div className="kitchen-floating-field">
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

                <div className="kitchen-floating-field">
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

            <div className="kitchen-floating-field">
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

            <div className="kitchen-floating-field">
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
                className="kitchen-eye-button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {isRegister && (
              <div className="kitchen-floating-field">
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
                  className="kitchen-eye-button"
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

            <button type="submit" className="kitchen-submit-button">
              {isRegister ? "CREATE ACCOUNT" : "LOGIN TO KITCHEN"}
            </button>
          </form>

          <div className="kitchen-auth-switch">
            {isRegister
              ? "Already have an account?"
              : "New to Lux Cafe?"}

            <button type="button" onClick={switchMode}>
              {isRegister ? "Login" : "Register"}
            </button>
          </div>

          <div className="kitchen-secure-note">
            <ShieldCheck size={15} />
            <span>Lux Cafe Kitchen Portal</span>
          </div>
        </section>
      </div>
    </div>
  );
}

export default KitchenLogin;
