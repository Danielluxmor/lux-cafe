
import { createContext, useState } from "react";

import {
  login as loginApi,
  logout as logoutApi,
  getCurrentUser,
  getToken,
} from "../services/authService";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getCurrentUser());
  const [token, setToken] = useState(() => getToken());

  const handleLogin = async (email, password) => {
    const data = await loginApi(email, password);

    const userData = {
      id: data.id,
      fullName: data.fullName,
      email: data.email,
      role: data.role,
    };

    setUser(userData);
    setToken(data.token);

    return data;
  };

  const handleLogout = () => {
    logoutApi();

    setUser(null);
    setToken(null);
  };

  const value = {
    user,
    token,
    isAuthenticated: Boolean(token),
    login: handleLogin,
    logout: handleLogout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
