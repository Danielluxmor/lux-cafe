
import "./WaiterLogin.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Mail, Eye, EyeOff } from "lucide-react";

export default function WaiterLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Temporary login demonstration
    console.log("Waiter Login:", { email, password });

    // Navigate to waiter dashboard
    navigate("/waiter/dashboard");
  };

  return (
    <div className="waiter-login-page">
      <form className="waiter-login-form" onSubmit={handleSubmit}>

        <Lock size={40} />

        <h1>Waiter Login</h1>

        <p>Welcome back to Lux Cafe Waiter Panel</p>

        <label>Email Address</label>

        <div className="waiter-input-group">
          <Mail size={18} />

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <label>Password</label>

        <div className="waiter-input-group">

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>

        </div>

        <button type="submit">
          Login
        </button>

      </form>
    </div>
  );
}
