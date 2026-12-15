
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ChefHat,
  Mail,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";

import "./KitchenLogin.css";

function KitchenLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    // Temporary demo navigation only.
    // Add backend authentication before production use.
    navigate("/kitchen/orders");
  };

  return (
    <div className="kitchen-login-page">

      <form
        className="kitchen-login-form"
        onSubmit={handleLogin}
      >

        <ChefHat size={48} />

        <h1>Kitchen Login</h1>

        <p>Welcome back! Login to manage kitchen orders.</p>

        <label>Email Address</label>

        <div className="kitchen-input-group">
          <Mail size={19} />

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <label>Password</label>

        <div className="kitchen-input-group">
          <Lock size={19} />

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
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeOff size={19} />
            ) : (
              <Eye size={19} />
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

export default KitchenLogin;
